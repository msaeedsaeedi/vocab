package wallpaper

import (
	"bytes"
	"embed"
	"encoding/base64"
	"fmt"
	"html"
	"html/template"
	"log"
	"regexp"
	"strings"
	"sync"

	"github.com/macawls/ogre/v3"
)

//go:embed assets/fonts/*.ttf
//go:embed assets/bg-image.png
var embedded embed.FS

type wordData struct {
	text       string
	definition string
	example    string
	pos        string
}

const (
	defaultWidth  = 1920
	defaultHeight = 1080
	jpegQuality   = 95
)

type tmplData struct {
	Width      int
	Height     int
	BgImage    template.URL
	Text       string
	Definition string
	Example    template.HTML
	Pos        string
}

var pageTmpl = template.Must(template.New("wallpaper").Parse(
	`<div style="position:relative;width:{{.Width}}px;height:{{.Height}}px;">` +
		`<img src="{{.BgImage}}" style="position:absolute;top:0;left:0;width:100%;height:100%;" />` +
		`<div style="position:absolute;top:0;left:0;width:100%;height:100%;display:flex;align-items:center;justify-content:flex-end;padding-right:160px;">` +
		`<div style="display:flex;flex-direction:column;align-items:flex-end;text-align:right">` +
		`<div style="font-family:Inter-Italic;font-size:36px;color:rgb(135, 159, 181);letter-spacing:0.02em;position:relative;z-index:1;margin-bottom:-36px;">{{.Pos}}</div>` +
		`<div style="font-family:Fraunces;font-size:164px;color:#FFFFFF;text-align: right;">{{.Text}}</div>` +
		`<div style="font-family:Inter;font-size:36px;color:#d0d1d2;margin-top:18px;">{{.Definition}}</div>` +
		`<div style="font-family:Inter-Italic;font-size:32px;color:#a2a5a8;margin-top:64px;">― {{.Example}}</div>` +
		`</div>` +
		`</div>` +
		`</div>`,
))

var (
	initOnce sync.Once
	initErr  error
	renderer *ogre.Renderer
)

// fontDef identifies one of the embedded static fonts. Every face carries its
// real weight and style so ogre's font Manager.Resolve picks the right one.
type fontDef struct {
	file   string
	name   string
	weight int
	style  string
}

// TODO(wallpaper): consolidate the five static TTFs into variable fonts and
// drive weight/style with font-variation-settings (ogre v3.1+ honors it).
// A single variable font per family would replace this per-style file split
// (Inter / Inter-Italic / Inter-MediumItalic / Inter-Bold) and shrink the
// binary by several hundred KB.
var requiredFonts = []fontDef{
	{"Fraunces.ttf", "Fraunces", 400, "normal"},
	{"Inter-Regular.ttf", "Inter", 400, "normal"},
	{"Inter-Bold.ttf", "Inter", 700, "normal"},
	{"Inter-Italic.ttf", "Inter-Italic", 400, "italic"},
	{"Inter-MediumItalic.ttf", "Inter-MediumItalic", 500, "italic"},
}

// ensureRenderer lazily loads the embedded fonts and constructs the renderer.
func ensureRenderer() error {
	initOnce.Do(func() {
		renderer = ogre.NewRenderer()
		missing := make([]string, 0)
		for _, f := range requiredFonts {
			if _, err := embedded.ReadFile("assets/fonts/" + f.file); err != nil {
				missing = append(missing, f.file)
			}
		}
		if len(missing) > 0 {
			initErr = fmt.Errorf("missing required font files: %s; download each exact file and place it in internal/wallpaper/assets/fonts", strings.Join(missing, ", "))
			log.Print(initErr)
			return
		}
		for _, f := range requiredFonts {
			data, err := embedded.ReadFile("assets/fonts/" + f.file)
			if err != nil {
				initErr = fmt.Errorf("missing required font %s: %w", f.file, err)
				log.Print(initErr)
				return
			}
			if err := renderer.LoadFont(ogre.FontSource{Name: f.name, Weight: f.weight, Style: f.style, Data: data}); err != nil {
				initErr = fmt.Errorf("load font %s: %w", f.name, err)
				log.Print(initErr)
				return
			}
		}
	})
	return initErr
}

var (
	bgOnce sync.Once
	bgURI  template.URL
	bgErr  error
)

// backgroundURI returns the data-URI for the embedded background image,
// encoding the (large) PNG to base64 only once per process.
func backgroundURI() (template.URL, error) {
	bgOnce.Do(func() {
		bgData, err := embedded.ReadFile("assets/bg-image.png")
		if err != nil {
			bgErr = fmt.Errorf("read bg image: %w", err)
			return
		}
		bgURI = template.URL("data:image/png;base64," + base64.StdEncoding.EncodeToString(bgData))
	})
	return bgURI, bgErr
}

// render lays out w over the embedded background and returns the resulting
// image encoded as JPEG. width and height are expected to be positive.
func render(w wordData, width, height int) ([]byte, error) {
	if width <= 0 {
		width = defaultWidth
	}
	if height <= 0 {
		height = defaultHeight
	}
	if err := ensureRenderer(); err != nil {
		return nil, err
	}

	bgURI, err := backgroundURI()
	if err != nil {
		return nil, err
	}

	data := tmplData{
		Width:      width,
		Height:     height,
		BgImage:    bgURI,
		Text:       w.text,
		Definition: w.definition,
		Example:    highlightExample(w.example, w.text),
		Pos:        w.pos,
	}

	var buf bytes.Buffer
	if err := pageTmpl.Execute(&buf, data); err != nil {
		return nil, fmt.Errorf("execute template: %w", err)
	}

	// Render JPEG straight from the layout tree; ogre's 4:4:4 encoder skips
	// the PNG round-trip (encode -> decode -> re-encode) entirely.
	result, err := renderer.Render(buf.String(), ogre.Options{
		Width:   width,
		Height:  height,
		Format:  ogre.FormatJPEG,
		Quality: jpegQuality,
	})
	if err != nil {
		return nil, fmt.Errorf("ogre render: %w", err)
	}
	return result.Data, nil
}

func highlightExample(example, word string) template.HTML {
	escaped := html.EscapeString(example)
	if word == "" {
		return template.HTML(escaped)
	}

	pattern := `(?i)\b` + regexp.QuoteMeta(html.EscapeString(word)) + `\b`
	re := regexp.MustCompile(pattern)
	const open = `<span style="font-family:Inter-MediumItalic;color:#f2f3f4">`
	const close = `</span>`
	highlighted := re.ReplaceAllStringFunc(escaped, func(match string) string {
		return open + match + close
	})
	// ogre trims text at inline-element boundaries; keep spaces on either side
	// of a highlighted match with a zero-width separator.
	highlighted = strings.ReplaceAll(highlighted, " "+open, " \u200b"+open)
	highlighted = strings.ReplaceAll(highlighted, close+" ", close+"\u200b ")
	return template.HTML(highlighted)
}

package wallpaper

import (
	"fmt"
	"log"
	"os"
	"path/filepath"

	"github.com/msaeedsaeedi/vocab/internal/apppaths"
)

// Word is the lexical content shown on the wallpaper during exposure.
type Word struct {
	Text       string
	Definition string
	Example    string
	Pos        string
}

// Option customizes the rendered image dimensions.
type Option struct {
	Width  int
	Height int
}

// Render draws the word wallpaper, writes it to the data dir, and sets it as
// the desktop background.
func Render(w Word, opt Option) error {
	data, err := renderWord(w, opt)
	if err != nil {
		return err
	}

	out, err := apppaths.WallpaperImagePath()
	if err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Dir(out), 0755); err != nil {
		return fmt.Errorf("wallpaper: mkdir: %w", err)
	}
	if err := writeJPEG(out, data); err != nil {
		return fmt.Errorf("wallpaper: %w", err)
	}

	info, err := os.Stat(out)
	if err != nil {
		return fmt.Errorf("wallpaper: stat: %w", err)
	}
	log.Printf("wallpaper: written %s (%d bytes)", out, info.Size())
	if info.Size() == 0 {
		return fmt.Errorf("wallpaper: output file is empty")
	}

	if err := Set(out); err != nil {
		return fmt.Errorf("wallpaper: set: %w", err)
	}
	return nil
}

// RenderPreview draws the word wallpaper to path without setting it.
func RenderPreview(w Word, path string, opt Option) error {
	data, err := renderWord(w, opt)
	if err != nil {
		return err
	}
	if err := writeJPEG(path, data); err != nil {
		return fmt.Errorf("preview: %w", err)
	}
	log.Printf("preview: written %s", path)
	return nil
}

func renderWord(w Word, opt Option) ([]byte, error) {
	return render(wordData{
		text:       w.Text,
		definition: w.Definition,
		example:    w.Example,
		pos:        w.Pos,
	}, opt.Width, opt.Height)
}

func writeJPEG(path string, data []byte) error {
	if err := os.WriteFile(path, data, 0644); err != nil {
		return fmt.Errorf("write: %w", err)
	}
	return nil
}

package wallpaper

import (
	"bytes"
	"image/jpeg"
	"os"
	"path/filepath"
	"testing"
)

var testWord = Word{
	Text:       "Fortuitous",
	Definition: "happening by accident",
	Example:    "Their meeting was entirely fortuitous.",
	Pos:        "adj.",
}

func TestRender(t *testing.T) {
	data, err := render(wordData{
		text:       testWord.Text,
		definition: testWord.Definition,
		example:    testWord.Example,
		pos:        testWord.Pos,
	}, 320, 180)
	if err != nil {
		t.Fatalf("render: %v", err)
	}
	if len(data) == 0 {
		t.Fatal("render returned empty output")
	}
	img, err := jpeg.Decode(bytes.NewReader(data))
	if err != nil {
		t.Fatalf("decode render output: %v", err)
	}
	b := img.Bounds()
	if b.Dx() != 320 || b.Dy() != 180 {
		t.Fatalf("rendered image is %dx%d, want 320x180", b.Dx(), b.Dy())
	}
}

func TestWriteJPEG(t *testing.T) {
	path := filepath.Join(t.TempDir(), "out.jpg")
	data := []byte{0xff, 0xd8, 0xff, 0xe0, 0x01}

	if err := writeJPEG(path, data); err != nil {
		t.Fatalf("writeJPEG: %v", err)
	}
	got, err := os.ReadFile(path)
	if err != nil {
		t.Fatalf("read written jpeg: %v", err)
	}
	if !bytes.Equal(got, data) {
		t.Fatalf("written bytes = %v, want %v", got, data)
	}
}

func TestWriteJPEGError(t *testing.T) {
	if err := writeJPEG("/nonexistent/deep/out.jpg", []byte{0xff}); err == nil {
		t.Fatal("writeJPEG to invalid path should error")
	}
}

func TestRenderPreview(t *testing.T) {
	path := filepath.Join(t.TempDir(), "preview.jpg")
	if err := RenderPreview(testWord, path, Option{Width: 320, Height: 180}); err != nil {
		t.Fatalf("RenderPreview: %v", err)
	}

	f, err := os.Open(path)
	if err != nil {
		t.Fatalf("open preview: %v", err)
	}
	defer f.Close()
	img, err := jpeg.Decode(f)
	if err != nil {
		t.Fatalf("decode preview: %v", err)
	}
	if b := img.Bounds(); b.Dx() != 320 || b.Dy() != 180 {
		t.Fatalf("preview is %dx%d, want 320x180", b.Dx(), b.Dy())
	}
}

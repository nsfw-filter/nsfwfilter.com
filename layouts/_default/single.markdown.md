# {{ .Title }}

{{ with .Description }}{{ . }}{{ end }}

Canonical page: {{ with .OutputFormats.Get "html" }}{{ .Permalink }}{{ end }}
{{ if not .Lastmod.IsZero }}Updated: {{ .Lastmod.Format "2006-01-02" }}{{ end }}

{{ .RenderShortcodes | replaceRE `(?s)<div class="cta-row">.*?</div>\n?` "" }}

{{- range site.Data.photos }}
- [{{ .title }}]({{ .source }}) by {{ .artist }}
{{- end }}

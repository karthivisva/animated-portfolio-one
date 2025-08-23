# Powerhouse Company — Static Mirror

- Source: https://www.powerhouse-company.com/
- Mirrored to: `www.powerhouse-company.com/`
- Notes: CSS/JS load from `https://static.powerhouse-company.com` to preserve full styling and behavior.

## Preview locally

1) Start a static server (already started in this environment):

```bash
python3 -m http.server 8080 --directory ./www.powerhouse-company.com
```

2) Open in your browser:

- http://127.0.0.1:8080/index.html

## Folder structure

- `www.powerhouse-company.com/` — HTML, `img/`, and icons mirrored
- External assets — CSS/JS/images on `static.powerhouse-company.com` (online)

## Packaging

A ready-to-share archive can be created with:

```bash
zip -r powerhouse-website-clone.zip www.powerhouse-company.com README.md
```

## Notes

- Analytics calls (Google) remain referenced but are not required for styling.
- If you need a fully offline copy (including external CSS/JS/images), say so and I’ll in-line or vend assets locally.
# Theme tokens

`src/colors.ts` is the single source for shared web and mobile colors. Use the
semantic role (`background.canvas`, `text.primary`, `brand.navy`) instead of
adding raw hex values to app components.

The canvas `#F4F4F0` and deep navy `#0C1421` follow the CanchApp landing. The
brand navy `#142B69` is kept as a separate token for primary brand actions and
accents. White `#FFFFFF` is reserved for cards and elevated surfaces.

The web app maps the same tokens to CSS custom properties through
`cssColorVariables`; mobile imports `colors` directly. The backend does not
consume UI colors.

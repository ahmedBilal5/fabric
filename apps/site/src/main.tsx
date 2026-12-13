import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist-mono/400.css";
import "./styles/page.css";

import { ThemeProvider } from "@mui/material/styles";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { useAppearance, useScheme } from "./appearance";
import { brandTheme, SyncScheme } from "./themes";

// The live screens use Fabric's theme in the mode and brand chosen in the header. No
// CssBaseline: the page's own stylesheet owns the body, and the screens style themselves.
function Root() {
  const { brand } = useAppearance();
  const scheme = useScheme();
  return (
    <ThemeProvider theme={brandTheme(brand)} defaultMode={scheme} storageManager={null}>
      <SyncScheme scheme={scheme} />
      <App />
    </ThemeProvider>
  );
}

// biome-ignore lint/style/noNonNullAssertion: the root element is in index.html.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);

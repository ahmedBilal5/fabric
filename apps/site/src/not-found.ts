// The 404 page is plain HTML. This entry loads the site's styles for it and the docs
// search in its header.
import "./styles/page.css";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { Search } from "./search/Search";

const root = document.getElementById("search");
if (root) createRoot(root).render(createElement(Search));

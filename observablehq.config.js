// See https://observablehq.com/framework/config for documentation.
export default {
  // The app's title; used in the sidebar and webpage titles.
  title: "DataViz Workshop",

  // The pages and sections in the sidebar.
  pages: [
    {
      name: "Examples",
      pages: [
        {name: "Example dashboard", path: "/example-dashboard"},
        {name: "Example report", path: "/example-report"}
      ]
    },
    {
      name: "Project",
      pages: [
        {name: "Project Sketches", path: "/project"}
      ]
    }
  ],

  // Content to add to the head of the page, e.g. for a favicon:
  head: '<link rel="icon" href="observable.png" type="image/png" sizes="32x32">',

  // The path to the source root.
  root: "src",

  // Custom stylesheet for lavender background theme
  style: "custom-style.css",

  // Footer
  footer: "Built with Observable.",

  // Search
  search: true,
};

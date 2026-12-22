// Figma file: zatty Design System
export const FIGMA_FILE_URL = "https://www.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System";
export const FIGMA_EMBED_URL =
  "https://embed.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System?node-id=2-2&embed-host=share";

// nodeId is set once the component exists in Figma as a real component / variant set.
export const FIGMA_COMPONENTS = [
  { name: "Button", category: "Actions", story: "components-actions-button--docs", nodeId: "2-165" },
  { name: "IconButton", category: "Actions", story: "components-actions-iconbutton--docs", nodeId: "2-183" },
  { name: "Link", category: "Actions", story: "components-actions-link--docs", nodeId: "2-199" },
  { name: "Text", category: "Typography", story: "components-typography-text--docs", nodeId: "2-209" },
  { name: "FormField", category: "Inputs", story: "components-inputs-formfield--docs", nodeId: "2-227" },
  { name: "Input", category: "Inputs", story: "components-inputs-input--docs", nodeId: "2-241" },
  { name: "Textarea", category: "Inputs", story: "components-inputs-textarea--docs", nodeId: "2-257" },
  { name: "Select", category: "Inputs", story: "components-inputs-select--docs", nodeId: "2-268" },
  { name: "Checkbox", category: "Inputs", story: "components-inputs-checkbox--docs", nodeId: "2-280" },
  { name: "Radio", category: "Inputs", story: "components-inputs-radio--docs", nodeId: "2-301" },
  { name: "Switch", category: "Inputs", story: "components-inputs-switch--docs", nodeId: "2-317" },
  { name: "Icon", category: "Display", story: "components-display-icon--docs", nodeId: null },
  { name: "Chip", category: "Display", story: "components-display-chip--docs", nodeId: null },
  { name: "Badge", category: "Display", story: "components-display-badge--docs", nodeId: null },
  { name: "Card", category: "Display", story: "components-display-card--docs", nodeId: null },
  { name: "Avatar", category: "Display", story: "components-display-avatar--docs", nodeId: null },
  { name: "Divider", category: "Display", story: "components-display-divider--docs", nodeId: null },
  { name: "Skeleton", category: "Display", story: "components-display-skeleton--docs", nodeId: null },
  { name: "Table", category: "Display", story: "components-display-table--docs", nodeId: null },
  { name: "Alert", category: "Feedback", story: "components-feedback-alert--docs", nodeId: null },
  { name: "Toast", category: "Feedback", story: "components-feedback-toast--docs", nodeId: null },
  { name: "Progress", category: "Feedback", story: "components-feedback-progress--docs", nodeId: null },
  { name: "Spinner", category: "Feedback", story: "components-feedback-spinner--docs", nodeId: null },
  { name: "Tabs", category: "Navigation", story: "components-navigation-tabs--docs", nodeId: null },
  { name: "Pagination", category: "Navigation", story: "components-navigation-pagination--docs", nodeId: null },
  { name: "Breadcrumb", category: "Navigation", story: "components-navigation-breadcrumb--docs", nodeId: null },
  { name: "Accordion", category: "Navigation", story: "components-navigation-accordion--docs", nodeId: null },
  { name: "Dialog", category: "Overlay", story: "components-overlay-dialog--docs", nodeId: null },
  { name: "Tooltip", category: "Overlay", story: "components-overlay-tooltip--docs", nodeId: null },
  { name: "Dropdown", category: "Overlay", story: "components-overlay-dropdown--docs", nodeId: null },
  { name: "Container", category: "Layout", story: "components-layout-container--docs", nodeId: null },
];

export function figmaNodeUrl(nodeId) {
  return nodeId ? `${FIGMA_FILE_URL}?node-id=${nodeId}` : FIGMA_FILE_URL;
}

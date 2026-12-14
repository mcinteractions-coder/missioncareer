// Optimised WebP versions of the blog photos (CDN). Keyed by post id;
// posts uploaded later fall back to their stored image.
export const BLOG_IMAGE_VARIANTS: Record<string, { small: string; large: string }> = {
  "083e0dba-ece1-4b8a-9e69-d0365c1a62a1": { small: "/__l5e/assets-v1/f9aa8881-3511-4e46-9402-9badebe725a7/blog-083e0dba-ece1-4b8a-9e69-d0365c1a62a1-800.webp", large: "/__l5e/assets-v1/7520f28c-fc9c-4a2e-b6a4-8bf26b3cc39d/blog-083e0dba-ece1-4b8a-9e69-d0365c1a62a1-1600.webp" },
  "54b6d5d9-b4da-47a0-ba4a-7a2caf4fac36": { small: "/__l5e/assets-v1/92098731-727c-45f7-b7d1-737b56386961/blog-54b6d5d9-b4da-47a0-ba4a-7a2caf4fac36-800.webp", large: "/__l5e/assets-v1/99797d9e-725b-468e-8bb7-b4ca6753ae12/blog-54b6d5d9-b4da-47a0-ba4a-7a2caf4fac36-1600.webp" },
  "5ddd2837-806c-4f55-8740-248310fdbeb3": { small: "/__l5e/assets-v1/7728411f-6532-448f-9e4f-1eba7e75f0cc/blog-5ddd2837-806c-4f55-8740-248310fdbeb3-800.webp", large: "/__l5e/assets-v1/548c62a8-2b1e-48c2-84ff-a12545fe8cd8/blog-5ddd2837-806c-4f55-8740-248310fdbeb3-1600.webp" },
  "7bead02c-7f2e-43b0-b764-4d48a41f6d6c": { small: "/__l5e/assets-v1/d4630f7d-e0ad-4223-908f-7e5f83f2f097/blog-7bead02c-7f2e-43b0-b764-4d48a41f6d6c-800.webp", large: "/__l5e/assets-v1/ef2ba284-8ebb-4de5-84c4-7facdc0df33a/blog-7bead02c-7f2e-43b0-b764-4d48a41f6d6c-1600.webp" },
  "980bf744-efd6-4725-8fcd-90a176e5ac74": { small: "/__l5e/assets-v1/e215d4a7-ff83-4a16-bcf0-11b9b418f212/blog-980bf744-efd6-4725-8fcd-90a176e5ac74-800.webp", large: "/__l5e/assets-v1/2a73dc01-7e54-4d0e-951f-7e4675321176/blog-980bf744-efd6-4725-8fcd-90a176e5ac74-1600.webp" },
  "ac6a3d93-36ca-4f7f-810e-477340127b83": { small: "/__l5e/assets-v1/d898897d-165e-44f8-8a85-e0948cc92270/blog-ac6a3d93-36ca-4f7f-810e-477340127b83-800.webp", large: "/__l5e/assets-v1/7e471dbb-5982-47b2-8179-fd6d11bdc7ec/blog-ac6a3d93-36ca-4f7f-810e-477340127b83-1600.webp" },
  "b20a7858-4dfc-4edd-a348-88ea48c1b872": { small: "/__l5e/assets-v1/8a548067-c26f-46be-9df2-418f9be28b6d/blog-b20a7858-4dfc-4edd-a348-88ea48c1b872-800.webp", large: "/__l5e/assets-v1/ffedb2e0-bb1c-46d5-bc99-6af55cb3f376/blog-b20a7858-4dfc-4edd-a348-88ea48c1b872-1600.webp" },
  "bc14f93e-1866-48eb-b611-36c70de1fa3d": { small: "/__l5e/assets-v1/65a835cb-6e68-41a8-bd6a-2541f432f962/blog-bc14f93e-1866-48eb-b611-36c70de1fa3d-800.webp", large: "/__l5e/assets-v1/7ea07a02-3373-4b14-9879-3cc761251b4b/blog-bc14f93e-1866-48eb-b611-36c70de1fa3d-1600.webp" },
  "e9e599d7-7823-4b22-8125-833e1232570f": { small: "/__l5e/assets-v1/ba12388f-e328-4266-80dd-bedd5ecff030/blog-e9e599d7-7823-4b22-8125-833e1232570f-800.webp", large: "/__l5e/assets-v1/59294b37-0229-4d10-ab7f-05665baf6e6c/blog-e9e599d7-7823-4b22-8125-833e1232570f-1600.webp" },
  "f6b7125d-ff66-4cb7-b17c-a6cb520f87c6": { small: "/__l5e/assets-v1/65dc4d86-fe38-4f40-a406-3fee877dd8d4/blog-f6b7125d-ff66-4cb7-b17c-a6cb520f87c6-800.webp", large: "/__l5e/assets-v1/2a2362bb-cb26-40cc-884c-2bea24f39b53/blog-f6b7125d-ff66-4cb7-b17c-a6cb520f87c6-1600.webp" },
  "fd561dbc-7ccf-4e9d-97b0-e27776cc1824": { small: "/__l5e/assets-v1/d18dd589-3e9b-486a-b5c3-866e4bdc5dc5/blog-fd561dbc-7ccf-4e9d-97b0-e27776cc1824-800.webp", large: "/__l5e/assets-v1/e656d0d3-c85e-436d-9d43-ae531d2d9fcf/blog-fd561dbc-7ccf-4e9d-97b0-e27776cc1824-1600.webp" },
};

export function blogImageSrcSet(id: string): string | undefined {
  const v = BLOG_IMAGE_VARIANTS[id];
  return v ? `${v.small} 800w, ${v.large} 1600w` : undefined;
}

import { describe, expect, it } from "vitest";

import { metadata as guiasIndexMetadata } from "@/app/guias/page";
import { coursesHubMetadata } from "@/components/landing/CoursesHubPage";
import { guias } from "@/content/guias";
import { landings } from "@/content/landings";
import { condiciones, privacidad } from "@/content/legal";

import {
  articleSchema,
  buildMetadata,
  DEFAULT_TITLE,
  formatPageTitle,
  LOGO_PATH,
  MAX_TITLE_LENGTH,
  organizationId,
  organizationSchema,
  websiteSchema,
} from "./seo";

const templatedTitles = [
  ...landings.map((landing) => landing.seo.title),
  ...guias.map((guia) => guia.seoTitle),
  condiciones.seoTitle,
  privacidad.seoTitle,
  String(guiasIndexMetadata.title),
  String(coursesHubMetadata.title),
];

describe("page titles", () => {
  it.each(templatedTitles)("keeps '%s' within the limit once the site suffix is added", (title) => {
    expect(formatPageTitle(title).length).toBeLessThanOrEqual(MAX_TITLE_LENGTH);
  });

  it("keeps the default home title within the limit", () => {
    expect(DEFAULT_TITLE.length).toBeLessThanOrEqual(MAX_TITLE_LENGTH);
  });
});

describe("buildMetadata", () => {
  it("declares a self-referencing canonical without hreflang alternates", () => {
    const metadata = buildMetadata({ title: "Cursos", description: "Descripción", path: "/cursos" });

    expect(metadata.alternates).toEqual({ canonical: "/cursos" });
  });
});

describe("structured data", () => {
  it("uses a square PNG logo for the organization", () => {
    const schema = organizationSchema([]);

    expect(schema.logo).toMatch(new RegExp(`${LOGO_PATH}$`));
  });

  it("describes the website published by the organization", () => {
    expect(websiteSchema()).toMatchObject({ "@type": "WebSite", publisher: { "@id": organizationId } });
  });

  it("credits guides to a person instead of the organization", () => {
    const guia = guias[0];

    const schema = articleSchema(guia);

    expect(schema.author).toMatchObject({ "@type": "Person", name: "Gustavo Ugarte" });
  });
});

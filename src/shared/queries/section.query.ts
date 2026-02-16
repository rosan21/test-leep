const sectionConfig = {
  tables: {
    section: "wp_omn_sections",
  },
};

export const querySectionName = `
    SELECT sec_name
    AS section_name
    FROM ${sectionConfig.tables.section}
    WHERE id = ?
`;

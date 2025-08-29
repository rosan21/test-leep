const schoolConfig = {
  tables: {
    school: "wp_omn_schools",
  },
};

export const querySchoolName = `
    SELECT sch_name
    AS school_name
    FROM ${schoolConfig.tables.school}
    WHERE id = ?
`;

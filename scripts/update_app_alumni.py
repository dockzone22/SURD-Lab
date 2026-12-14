with open(r'C:\Users\user\.gemini\antigravity\scratch\surd-lab-homepage\app.js', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Replace helper functions
target_helpers = """  // Helper to check if alumni is PhD
  const isPhdAlumni = (al) => {
    if (al.degrees && Array.isArray(al.degrees)) {
      return al.degrees.some(d =>
        (d.degreeKr && d.degreeKr.includes("박사")) ||
        (d.degreeEn && (d.degreeEn.includes("Ph.D") || d.degreeEn.includes("PhD")))
      );
    }
    if (al.degreeKr && al.degreeKr.includes("박사")) return true;
    if (al.degreeEn && (al.degreeEn.includes("Ph.D") || al.degreeEn.includes("PhD"))) return true;
    return false;
  };

  // Helper to get top graduation year
  const getTopYear = (al) => {
    if (al.degrees && al.degrees.length > 0) {
      const phdDeg = al.degrees.find(d => d.degreeKr && d.degreeKr.includes("박사"));
      if (phdDeg && phdDeg.gradYear) return parseInt(phdDeg.gradYear) || 0;
      return parseInt(al.degrees[0].gradYear) || 0;
    }
    if (al.graduationYear) return parseInt(al.graduationYear) || 0;
    return 0;
  };"""

replacement_helpers = """  // Helper to check if alumni is PhD
  const isPhdAlumni = (al) => {
    if (al.degrees && Array.isArray(al.degrees)) {
      return al.degrees.some(d =>
        (d.degreeKr && d.degreeKr.includes("박사")) ||
        (d.degreeEn && (d.degreeEn.includes("Ph.D") || d.degreeEn.includes("PhD")))
      );
    }
    if (al.degreeKr && al.degreeKr.includes("박사")) return true;
    if (al.degreeEn && (al.degreeEn.includes("Ph.D") || al.degreeEn.includes("PhD"))) return true;
    return false;
  };

  // Helper to check if alumni is Master's
  const isMastersAlumni = (al) => {
    if (al.degrees && Array.isArray(al.degrees)) {
      return al.degrees.some(d =>
        (d.degreeKr && d.degreeKr.includes("석사")) ||
        (d.degreeEn && (d.degreeEn.includes("M.S") || d.degreeEn.includes("Master")))
      );
    }
    if (al.degreeKr && al.degreeKr.includes("석사")) return true;
    if (al.degreeEn && (al.degreeEn.includes("M.S") || al.degreeEn.includes("Master"))) return true;
    return false;
  };

  // Helper to get PhD graduation year
  const getPhdYear = (al) => {
    if (al.degrees && al.degrees.length > 0) {
      const phdDeg = al.degrees.find(d =>
        (d.degreeKr && d.degreeKr.includes("박사")) ||
        (d.degreeEn && (d.degreeEn.includes("Ph.D") || d.degreeEn.includes("PhD")))
      );
      if (phdDeg && phdDeg.gradYear) return parseInt(phdDeg.gradYear) || 0;
      return parseInt(al.degrees[0].gradYear) || 0;
    }
    if (al.graduationYear) return parseInt(al.graduationYear) || 0;
    return 0;
  };

  // Helper to get Master's graduation year
  const getMastersYear = (al) => {
    if (al.degrees && al.degrees.length > 0) {
      const msDeg = al.degrees.find(d =>
        (d.degreeKr && d.degreeKr.includes("석사")) ||
        (d.degreeEn && (d.degreeEn.includes("M.S") || d.degreeEn.includes("Master")))
      );
      if (msDeg && msDeg.gradYear) return parseInt(msDeg.gradYear) || 0;
      return parseInt(al.degrees[0].gradYear) || 0;
    }
    if (al.graduationYear) return parseInt(al.graduationYear) || 0;
    return 0;
  };"""

# Normalize CRLF
content_norm = content.replace('\r\n', '\n')
target_norm = target_helpers.replace('\r\n', '\n')
replacement_norm = replacement_helpers.replace('\r\n', '\n')

assert target_norm in content_norm, "Target helpers not found"
content_norm = content_norm.replace(target_norm, replacement_norm, 1)

# 2. Replace lists
target_lists = """  // Separate PhD and Masters
  const phdList = SURD_DATA.alumni.filter(isPhdAlumni).sort((a, b) => getTopYear(b) - getTopYear(a));
  const mastersList = SURD_DATA.alumni.filter(al => !isPhdAlumni(al)).sort((a, b) => getTopYear(b) - getTopYear(a));"""

replacement_lists = """  // Separate PhD and Masters
  const phdList = SURD_DATA.alumni.filter(isPhdAlumni).sort((a, b) => getPhdYear(b) - getPhdYear(a));
  const mastersList = SURD_DATA.alumni.filter(isMastersAlumni).sort((a, b) => getMastersYear(b) - getMastersYear(a));"""

target_lists_norm = target_lists.replace('\r\n', '\n')
replacement_lists_norm = replacement_lists.replace('\r\n', '\n')

assert target_lists_norm in content_norm, "Target lists not found"
content_norm = content_norm.replace(target_lists_norm, replacement_lists_norm, 1)

# 3. Replace in phd render: const topYear = getTopYear(al); -> const topYear = getPhdYear(al);
target_phd_year = "const topYear = getTopYear(al);"
replacement_phd_year = "const topYear = getPhdYear(al);"
assert target_phd_year in content_norm, "Phd year not found"
content_norm = content_norm.replace(target_phd_year, replacement_phd_year, 1)

# 4. Replace in masters render: const topYear = getTopYear(al); -> const gradYear = getMastersYear(al);
# and ${topYear} Graduation -> ${gradYear} Graduation
target_masters_card = """      alumniContainer.innerHTML = mastersList.map(al => {
        const topYear = getTopYear(al);
        const nameEnClean = (al.nameEn || "").trim();
        const degreesHtml = (al.degrees || []).map(d =>
          `<span class="alumni-degree-item">${d.degreeKr} (${d.degreeEn})</span>`
        ).join("");

        return `
          <div class="alumni-card">
            <span class="alumni-year-badge">${topYear} Graduation</span>"""

replacement_masters_card = """      alumniContainer.innerHTML = mastersList.map(al => {
        const gradYear = getMastersYear(al);
        const nameEnClean = (al.nameEn || "").trim();
        const degreesHtml = (al.degrees || []).map(d =>
          `<span class="alumni-degree-item">${d.degreeKr} (${d.degreeEn})</span>`
        ).join("");

        return `
          <div class="alumni-card">
            <span class="alumni-year-badge">${gradYear} Graduation</span>"""

target_masters_card_norm = target_masters_card.replace('\r\n', '\n')
replacement_masters_card_norm = replacement_masters_card.replace('\r\n', '\n')

assert target_masters_card_norm in content_norm, "Target masters card not found"
content_norm = content_norm.replace(target_masters_card_norm, replacement_masters_card_norm, 1)

with open(r'C:\Users\user\.gemini\antigravity\scratch\surd-lab-homepage\app.js', 'w', encoding='utf-8', newline='\r\n') as f:
    f.write(content_norm.replace('\n', '\r\n'))

print("SUCCESS: app.js updated successfully!")

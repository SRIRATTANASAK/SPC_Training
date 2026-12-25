/**
 * Converts a screen title containing inline LaTeX into plain readable text
 * for browser tab titles and HTML title attributes.
 */
export function plainTitle(title: string): string {
  return title
    .replace(/\\hat\{\\sigma\}_\{\\text\{within\}\}/g, 'σ̂ within')
    .replace(/s_\{\\text\{overall\}\}/g, 's overall')
    .replace(/\\sigma\^2_\{\\text\{obs\}\}/g, 'σ²obs')
    .replace(/\\sigma\^2_\{\\text\{part\}\}/g, 'σ²part')
    .replace(/\\sigma\^2_\{\\text\{gage\}\}/g, 'σ²gage')
    .replace(/\\bar\{[xX]\}/g, 'X̄')
    .replace(/C_\{pk\(JEDEC\)\}/g, 'Cpk(JEDEC)')
    .replace(/C_\{pk\(AIAG\)\}/g, 'Cpk(AIAG)')
    .replace(/C_\{pk\}/g, 'Cpk(AIAG)')
    .replace(/P_\{pk\}/g, 'Cpk(JEDEC)')
    .replace(/C_p/g, 'Cp')
    .replace(/P_p/g, 'Pp')
    .replace(/H_0/g, 'H0')
    .replace(/H_1/g, 'H1')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\sigma/g, 'σ')
    .replace(/[$\\{}]/g, '')
    .replace(/`/g, '');
}

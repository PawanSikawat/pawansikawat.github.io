export const name = "Pawan Sikawat";
export const description = "Pawan Sikawat, Senior Software Engineer at Astronomer working on Apache Airflow, data platforms, and infrastructure.";
export const githubHandle = "PawanSikawat";
export const github = `https://github.com/${githubHandle}`;
export const linkedin = "https://www.linkedin.com/in/pawan-sikawat";
export const email = "mailto:pawanksikawat@gmail.com";
export const phone = "tel:+918003522534";

export function sitePath(path: string) {
  return import.meta.env.BASE_URL.replace(/\/$/, "") + path;
}

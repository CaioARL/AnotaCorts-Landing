/**
 * Configuração de versionamento do site.
 */
export interface AppVersion {
  version: string;
  releaseDate: string;
  environment: string;
}

export const APP_VERSION: AppVersion = {
  version: '2.5.0',
  releaseDate: '06/12/2026 às 01:39',
  environment: 'production',
};

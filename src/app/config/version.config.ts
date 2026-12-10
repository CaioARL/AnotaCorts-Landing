/**
 * Configuração de versionamento do site.
 */
export interface AppVersion {
  version: string;
  releaseDate: string;
  environment: string;
}

export const APP_VERSION: AppVersion = {
  version: '2.6.0',
  releaseDate: '10/12/2026 às 20:53',
  environment: 'production',
};

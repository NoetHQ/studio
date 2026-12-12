export type AwsConfigType = {
  readonly region: string;
  readonly bucket: string;
  readonly cfDistributionId: string;
};

export const awsBetaConfig: AwsConfigType = {
  region: 'ap-south-1',
  bucket: 'studio-beta.noethq.com',
  cfDistributionId: ''
};

export const awsReleaseConfig: AwsConfigType = {
  region: 'ap-south-1',
  bucket: 'studio.noethq.com',
  cfDistributionId: ''
};

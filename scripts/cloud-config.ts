export type AwsConfigType = {
  readonly region: string;
  readonly bucket: string;
  readonly cfDistributionId: string;
};

// Fill these in before the first deploy: the S3 bucket and CloudFront
// distribution that serve each environment.
export const awsBetaConfig: AwsConfigType = {
  region: 'ap-south-1',
  bucket: '',
  cfDistributionId: ''
};

export const awsReleaseConfig: AwsConfigType = {
  region: 'ap-south-1',
  bucket: '',
  cfDistributionId: ''
};

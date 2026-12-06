export interface CodebuddyPackageVersion {
    version?: string;
    publishConfig?: {
        customPackage?: {
            version?: string;
        };
    };
}
export declare function resolveCodebuddyServiceVersion(env?: {
    CLIENT_INFO_PRODUCT_VERSION?: string;
}, pkg?: CodebuddyPackageVersion): string | undefined;

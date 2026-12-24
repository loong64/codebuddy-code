import type { EnterpriseSkillSuiteHost, SkillSuiteCloudRepo, SkillSuiteSyncData, SkillSuiteSyncPart } from './contract';
export declare function isSyncDataComplete(data: unknown, requestedPart?: SkillSuiteSyncPart): data is SkillSuiteSyncData;
export declare function createEnterpriseSkillSuiteCloudRepo(host: Pick<EnterpriseSkillSuiteHost, 'requestSync'>): SkillSuiteCloudRepo;
//# sourceMappingURL=cloud-repo.d.ts.map
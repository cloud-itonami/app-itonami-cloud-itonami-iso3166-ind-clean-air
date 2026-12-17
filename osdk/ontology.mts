import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objAirQualityIntervention = defineObject({
  apiName: "AirQualityIntervention",
  displayName: "Candidate Intervention",
  pluralDisplayName: "Candidate Interventions",
  description: "A candidate air-quality intervention proposed by an NCAP city or state action plan, ranked by the portfolio selector.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    interventionName: str(),
    cityCode: str(),
    stateCode: str(),
    pm25ExposureReduction: dbl(),
    equityScore: dbl(),
    feasibilityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceDossier = defineObject({
  apiName: "EvidenceDossier",
  displayName: "Evidence Dossier",
  pluralDisplayName: "Evidence Dossiers",
  description: "An independently verifiable evidence package supporting a candidate intervention, checked against the approval ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dossierReference: str(),
    evidenceCompleteness: dbl(),
    verificationStatus: str(),
    ledgerEntryId: str(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCouncilApproval = defineObject({
  apiName: "CouncilApproval",
  displayName: "Council Approval Record",
  pluralDisplayName: "Council Approval Records",
  description: "An approval record from a governing council, independently re-derived by the governor layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approvalReference: str(),
    approvalStatus: str(),
    councilBody: str(),
    approvalDate: ts(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovalLedgerEntry = defineObject({
  apiName: "ApprovalLedgerEntry",
  displayName: "Approval Ledger Entry",
  pluralDisplayName: "Approval Ledger Entrys",
  description: "An immutable ledger entry used by the governor to independently verify evidence and council approvals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerHash: str(),
    verificationResult: str(),
    verifiedAt: ts(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPortfolioRanking = defineObject({
  apiName: "PortfolioRanking",
  displayName: "Portfolio Ranking",
  pluralDisplayName: "Portfolio Rankings",
  description: "A ranked list of committed interventions produced by the portfolio selector.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rankingTimestamp: ts(),
    totalCandidates: int(),
    committedCount: int(),
    scoringWeights: str(),
    rankingVersion: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryFramework = defineObject({
  apiName: "RegulatoryFramework",
  displayName: "Regulatory Framework",
  pluralDisplayName: "Regulatory Frameworks",
  description: "A regulatory framework or policy instrument governing NCAP interventions in a given jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameworkName: str(),
    jurisdictionCode: str(),
    effectiveDate: ts(),
    isActive: bool(),
    regulatoryBody: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkInterventionHasEvidenceDossier = defineLink({
  apiName: "interventionHasEvidenceDossier",
  one: {
    object: objAirQualityIntervention,
    metadata: {
      apiName: "evidenceDossiers",
      displayName: "evidenceDossiers",
      pluralDisplayName: "evidenceDossiers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceDossier,
    metadata: {
      apiName: "intervention",
      displayName: "intervention",
      pluralDisplayName: "intervention",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInterventionHasCouncilApproval = defineLink({
  apiName: "interventionHasCouncilApproval",
  one: {
    object: objAirQualityIntervention,
    metadata: {
      apiName: "councilApprovals",
      displayName: "councilApprovals",
      pluralDisplayName: "councilApprovals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCouncilApproval,
    metadata: {
      apiName: "intervention",
      displayName: "intervention",
      pluralDisplayName: "intervention",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceDossierVerifiedByLedger = defineLink({
  apiName: "evidenceDossierVerifiedByLedger",
  one: {
    object: objEvidenceDossier,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovalLedgerEntry,
    metadata: {
      apiName: "evidenceDossier",
      displayName: "evidenceDossier",
      pluralDisplayName: "evidenceDossier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCouncilApprovalVerifiedByLedger = defineLink({
  apiName: "councilApprovalVerifiedByLedger",
  one: {
    object: objCouncilApproval,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovalLedgerEntry,
    metadata: {
      apiName: "councilApproval",
      displayName: "councilApproval",
      pluralDisplayName: "councilApproval",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInterventionGovernedByFramework = defineLink({
  apiName: "interventionGovernedByFramework",
  one: {
    object: objAirQualityIntervention,
    metadata: {
      apiName: "regulatoryFrameworks",
      displayName: "regulatoryFrameworks",
      pluralDisplayName: "regulatoryFrameworks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryFramework,
    metadata: {
      apiName: "intervention",
      displayName: "intervention",
      pluralDisplayName: "intervention",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterInterventionCandidate = defineCreateObjectAction({
  objectType: objAirQualityIntervention,
  apiName: "register-intervention-candidate",
  displayName: "Register Intervention Candidate",
  description: "Registers a new candidate intervention from an NCAP city or state action plan into the portfolio pool.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    interventionName: reqStr(),
    cityCode: reqStr(),
    stateCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitEvidenceDossier = defineCreateObjectAction({
  objectType: objEvidenceDossier,
  apiName: "submit-evidence-dossier",
  displayName: "Submit Evidence Dossier",
  description: "Submits an evidence dossier for independent verification against the approval ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dossierReference: reqStr(),
    evidenceCompleteness: reqDbl(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyLedgerApproval = defineCreateObjectAction({
  objectType: objApprovalLedgerEntry,
  apiName: "verify-ledger-approval",
  displayName: "Verify Ledger Approval",
  description: "Independently re-derives evidence-completeness or council-approval status from a ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerHash: reqStr(),
    verificationResult: reqStr(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitGovernorDecision = defineCreateObjectAction({
  objectType: objAirQualityIntervention,
  apiName: "commit-governor-decision",
  displayName: "Commit Governor Decision",
  description: "Commits a candidate intervention into the portfolio when evidence and council approval are independently verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    interventionName: reqStr(),
    cityCode: reqStr(),
    stateCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputePortfolioRanking = defineCreateObjectAction({
  objectType: objPortfolioRanking,
  apiName: "compute-portfolio-ranking",
  displayName: "Compute Portfolio Ranking",
  description: "Ranks committed interventions by transparent priority score using exposure-reduction, equity, feasibility, and confidence weights.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rankingTimestamp: reqTs(),
    totalCandidates: reqInt(),
    committedCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

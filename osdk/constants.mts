export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-ind-clean-air" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.indcleanairportfolio" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166IndClea" as const;
export const ONTOLOGY_DISPLAY_NAME = "India Airshed Clean Air Portfolio" as const;
export const ONTOLOGY_SUMMARY = "Evidence-gated, council-approval-gated portfolio selection ontology for ranking India NCAP air-quality interventions by transparent priority scoring." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ind-clean-air-portfolio-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AirQualityIntervention": "entityId",
  "EvidenceDossier": "entityId",
  "CouncilApproval": "entityId",
  "ApprovalLedgerEntry": "entityId",
  "PortfolioRanking": "entityId",
  "RegulatoryFramework": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-intervention-candidate": {
    "objectType": "AirQualityIntervention",
    "primaryKey": "entityId"
  },
  "submit-evidence-dossier": {
    "objectType": "EvidenceDossier",
    "primaryKey": "entityId"
  },
  "verify-ledger-approval": {
    "objectType": "ApprovalLedgerEntry",
    "primaryKey": "entityId"
  },
  "commit-governor-decision": {
    "objectType": "AirQualityIntervention",
    "primaryKey": "entityId"
  },
  "compute-portfolio-ranking": {
    "objectType": "PortfolioRanking",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

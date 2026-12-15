import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EvidenceDossier } from './EvidenceDossier.js';
import type { CouncilApproval } from './CouncilApproval.js';
import type { RegulatoryFramework } from './RegulatoryFramework.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AirQualityIntervention {
  export type PropertyKeys =
    | 'cityCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'equityScore'
    | 'executionMode'
    | 'feasibilityScore'
    | 'governanceStatus'
    | 'interventionName'
    | 'pm25ExposureReduction'
    | 'stateCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly councilApprovals: CouncilApproval.ObjectSet;
    readonly evidenceDossiers: EvidenceDossier.ObjectSet;
    readonly regulatoryFrameworks: RegulatoryFramework.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CityCode'
     */
    readonly cityCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EquityScore'
     */
    readonly equityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeasibilityScore'
     */
    readonly feasibilityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InterventionName'
     */
    readonly interventionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Pm25ExposureReduction'
     */
    readonly pm25ExposureReduction: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StateCode'
     */
    readonly stateCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AirQualityIntervention, AirQualityIntervention.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AirQualityIntervention.Props = keyof AirQualityIntervention.Props,
  > = $Osdk.Instance<AirQualityIntervention, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AirQualityIntervention.Props = keyof AirQualityIntervention.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AirQualityIntervention extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AirQualityIntervention';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AirQualityIntervention.ObjectSet;
    props: AirQualityIntervention.Props;
    linksType: AirQualityIntervention.Links;
    strictProps: AirQualityIntervention.StrictProps;
    requiredProps: 'entityId';
    apiName: 'AirQualityIntervention';
    description: 'A candidate air-quality intervention proposed by an NCAP city or state action plan, ranked by the portfolio selector.';
    displayName: 'Candidate Intervention';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      councilApprovals: $ObjectMetadata.Link<CouncilApproval, true>;
      evidenceDossiers: $ObjectMetadata.Link<EvidenceDossier, true>;
      regulatoryFrameworks: $ObjectMetadata.Link<RegulatoryFramework, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CityCode'
       */
      cityCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EquityScore'
       */
      equityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeasibilityScore'
       */
      feasibilityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InterventionName'
       */
      interventionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Pm25ExposureReduction'
       */
      pm25ExposureReduction: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StateCode'
       */
      stateCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AirQualityIntervention';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AirQualityIntervention = {
  type: 'object',
  apiName: 'AirQualityIntervention',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AirQualityIntervention',
  },
} satisfies AirQualityIntervention & { internalDoNotUseMetadata: { rid: string } } as AirQualityIntervention;

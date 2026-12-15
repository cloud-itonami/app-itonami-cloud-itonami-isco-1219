import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PracticeEngagement } from './PracticeEngagement.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace ComplianceChecklist {
  export type PropertyKeys =
    | 'checklistId'
    | 'checklistName'
    | 'completedItems'
    | 'createdAt'
    | 'egressPermitted'
    | 'engagementId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isFullyVerified'
    | 'lastWalkthroughTimestamp'
    | 'totalItems'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: AuditLedgerEntry.ObjectSet;
    readonly engagement: $SingleLinkAccessor<PracticeEngagement>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChecklistId'
     */
    readonly checklistId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ChecklistName'
     */
    readonly checklistName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompletedItems'
     */
    readonly completedItems: $PropType['integer'] | undefined;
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
     *   display name: 'EngagementId'
     */
    readonly engagementId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFullyVerified'
     */
    readonly isFullyVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastWalkthroughTimestamp'
     */
    readonly lastWalkthroughTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalItems'
     */
    readonly totalItems: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ComplianceChecklist, ComplianceChecklist.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceChecklist.Props = keyof ComplianceChecklist.Props,
  > = $Osdk.Instance<ComplianceChecklist, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceChecklist.Props = keyof ComplianceChecklist.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceChecklist extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceChecklist';
  primaryKeyApiName: 'checklistId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceChecklist.ObjectSet;
    props: ComplianceChecklist.Props;
    linksType: ComplianceChecklist.Links;
    strictProps: ComplianceChecklist.StrictProps;
    requiredProps: 'checklistId';
    apiName: 'ComplianceChecklist';
    description: 'A structured checklist of regulatory and administrative compliance items that the robot walks through during each engagement cycle.';
    displayName: 'Compliance Checklist';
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
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      engagement: $ObjectMetadata.Link<PracticeEngagement, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'checklistId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChecklistId'
       */
      checklistId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChecklistName'
       */
      checklistName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompletedItems'
       */
      completedItems: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'EngagementId'
       */
      engagementId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFullyVerified'
       */
      isFullyVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastWalkthroughTimestamp'
       */
      lastWalkthroughTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalItems'
       */
      totalItems: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ComplianceChecklist';
    status: 'ACTIVE';
    titleProperty: 'checklistId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceChecklist = {
  type: 'object',
  apiName: 'ComplianceChecklist',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'checklistId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceChecklist',
  },
} satisfies ComplianceChecklist & { internalDoNotUseMetadata: { rid: string } } as ComplianceChecklist;

import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PracticeEngagement } from './PracticeEngagement.js';
import type { RobotTaskAssignment } from './RobotTaskAssignment.js';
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

export namespace DocumentRecord {
  export type PropertyKeys =
    | 'assignmentId'
    | 'complianceStatus'
    | 'createdAt'
    | 'documentCategory'
    | 'documentId'
    | 'egressPermitted'
    | 'engagementId'
    | 'executionMode'
    | 'fileLocation'
    | 'governanceStatus'
    | 'isDigitized'
    | 'scanTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly engagement: $SingleLinkAccessor<PracticeEngagement>;
    readonly robotTaskAssignment: $SingleLinkAccessor<RobotTaskAssignment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignmentId'
     */
    readonly assignmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceStatus'
     */
    readonly complianceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DocumentCategory'
     */
    readonly documentCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DocumentId'
     */
    readonly documentId: $PropType['string'];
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
     *   display name: 'FileLocation'
     */
    readonly fileLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDigitized'
     */
    readonly isDigitized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScanTimestamp'
     */
    readonly scanTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DocumentRecord, DocumentRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DocumentRecord.Props = keyof DocumentRecord.Props,
  > = $Osdk.Instance<DocumentRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DocumentRecord.Props = keyof DocumentRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DocumentRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DocumentRecord';
  primaryKeyApiName: 'documentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DocumentRecord.ObjectSet;
    props: DocumentRecord.Props;
    linksType: DocumentRecord.Links;
    strictProps: DocumentRecord.StrictProps;
    requiredProps: 'documentId';
    apiName: 'DocumentRecord';
    description: 'A scanned or filed document managed by the document-handling robot as part of compliance and administrative record-keeping.';
    displayName: 'Document Record';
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
      engagement: $ObjectMetadata.Link<PracticeEngagement, false>;
      robotTaskAssignment: $ObjectMetadata.Link<RobotTaskAssignment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'documentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignmentId'
       */
      assignmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceStatus'
       */
      complianceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DocumentCategory'
       */
      documentCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DocumentId'
       */
      documentId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'FileLocation'
       */
      fileLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDigitized'
       */
      isDigitized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScanTimestamp'
       */
      scanTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.DocumentRecord';
    status: 'ACTIVE';
    titleProperty: 'documentId';
    type: 'object';
    visibility: undefined;
  };
}

export const DocumentRecord = {
  type: 'object',
  apiName: 'DocumentRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'documentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DocumentRecord',
  },
} satisfies DocumentRecord & { internalDoNotUseMetadata: { rid: string } } as DocumentRecord;

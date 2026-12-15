import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DocumentRecord } from './DocumentRecord.js';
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

export namespace RobotTaskAssignment {
  export type PropertyKeys =
    | 'assignedTimestamp'
    | 'assignmentId'
    | 'completedTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompleted'
    | 'performanceScore'
    | 'robotIdentifier'
    | 'taskType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly documentRecords: DocumentRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedTimestamp'
     */
    readonly assignedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssignmentId'
     */
    readonly assignmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CompletedTimestamp'
     */
    readonly completedTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsCompleted'
     */
    readonly isCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PerformanceScore'
     */
    readonly performanceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotIdentifier'
     */
    readonly robotIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskType'
     */
    readonly taskType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RobotTaskAssignment, RobotTaskAssignment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RobotTaskAssignment.Props = keyof RobotTaskAssignment.Props,
  > = $Osdk.Instance<RobotTaskAssignment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RobotTaskAssignment.Props = keyof RobotTaskAssignment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RobotTaskAssignment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RobotTaskAssignment';
  primaryKeyApiName: 'assignmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RobotTaskAssignment.ObjectSet;
    props: RobotTaskAssignment.Props;
    linksType: RobotTaskAssignment.Links;
    strictProps: RobotTaskAssignment.StrictProps;
    requiredProps: 'assignmentId';
    apiName: 'RobotTaskAssignment';
    description: 'An assignment linking a document-handling robot to a specific task within an engagement, tracking execution state and performance metrics.';
    displayName: 'Robot Task Assignment';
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
      documentRecords: $ObjectMetadata.Link<DocumentRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assignmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedTimestamp'
       */
      assignedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssignmentId'
       */
      assignmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompletedTimestamp'
       */
      completedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsCompleted'
       */
      isCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PerformanceScore'
       */
      performanceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotIdentifier'
       */
      robotIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskType'
       */
      taskType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RobotTaskAssignment';
    status: 'ACTIVE';
    titleProperty: 'assignmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const RobotTaskAssignment = {
  type: 'object',
  apiName: 'RobotTaskAssignment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assignmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RobotTaskAssignment',
  },
} satisfies RobotTaskAssignment & { internalDoNotUseMetadata: { rid: string } } as RobotTaskAssignment;

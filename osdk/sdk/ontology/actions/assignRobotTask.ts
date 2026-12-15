import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignRobotTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedTimestamp: {
      displayName: 'AssignedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    assignmentId: {
      displayName: 'AssignmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedTimestamp: {
      displayName: 'CompletedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    performanceScore: {
      displayName: 'PerformanceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    robotIdentifier: {
      displayName: 'RobotIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskType: {
      displayName: 'TaskType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Assigns a document-handling robot to a specific task within an engagement, such as record scanning or filing.
   */
  export interface Params {
    readonly assignedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly assignmentId: ActionParam.PrimitiveType<'string'>;

    readonly completedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly performanceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly robotIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly taskType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a document-handling robot to a specific task within an engagement, such as record scanning or filing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignRobotTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignRobotTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a document-handling robot to a specific task within an engagement, such as record scanning or filing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assignedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} assignmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"double">} [performanceScore]
 * @param {ActionParam.PrimitiveType<"string">} robotIdentifier
 * @param {ActionParam.PrimitiveType<"string">} taskType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignRobotTask extends ActionDefinition<assignRobotTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignRobotTask';
    description: 'Assigns a document-handling robot to a specific task within an engagement, such as record scanning or filing.';
    displayName: 'Assign Robot Task';
    modifiedEntities: {
      RobotTaskAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignRobotTask.ParamsDefinition;
    rid: 'ri.action.assign-robot-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-robot-task';

    signatures: assignRobotTask.Signatures;
  };
  apiName: 'assignRobotTask';
  type: 'action';
  unsanitizedApiName: 'assign-robot-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignRobotTask: assignRobotTask = {
  apiName: 'assignRobotTask',
  type: 'action',
  unsanitizedApiName: 'assign-robot-task',
  osdkMetadata: $osdkMetadata,
};

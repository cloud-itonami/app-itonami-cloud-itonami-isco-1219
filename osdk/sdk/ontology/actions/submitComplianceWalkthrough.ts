import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitComplianceWalkthrough {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checklistId: {
      displayName: 'ChecklistId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checklistName: {
      displayName: 'ChecklistName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedItems: {
      displayName: 'CompletedItems';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    engagementId: {
      displayName: 'EngagementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isFullyVerified: {
      displayName: 'IsFullyVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastWalkthroughTimestamp: {
      displayName: 'LastWalkthroughTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalItems: {
      displayName: 'TotalItems';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Records the completion of a robot-performed compliance walkthrough against a checklist, updating verification status and item counts.
   */
  export interface Params {
    readonly checklistId: ActionParam.PrimitiveType<'string'>;

    readonly checklistName: ActionParam.PrimitiveType<'string'>;

    readonly completedItems: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFullyVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastWalkthroughTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalItems: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the completion of a robot-performed compliance walkthrough against a checklist, updating verification status and item counts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitComplianceWalkthrough.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitComplianceWalkthrough.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the completion of a robot-performed compliance walkthrough against a checklist, updating verification status and item counts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checklistId
 * @param {ActionParam.PrimitiveType<"string">} checklistName
 * @param {ActionParam.PrimitiveType<"integer">} completedItems
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [engagementId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFullyVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastWalkthroughTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} totalItems
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitComplianceWalkthrough extends ActionDefinition<submitComplianceWalkthrough.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitComplianceWalkthrough';
    description: 'Records the completion of a robot-performed compliance walkthrough against a checklist, updating verification status and item counts.';
    displayName: 'Submit Compliance Walkthrough';
    modifiedEntities: {
      ComplianceChecklist: {
        created: true;
        modified: false;
      };
    };
    parameters: submitComplianceWalkthrough.ParamsDefinition;
    rid: 'ri.action.submit-compliance-walkthrough';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-compliance-walkthrough';

    signatures: submitComplianceWalkthrough.Signatures;
  };
  apiName: 'submitComplianceWalkthrough';
  type: 'action';
  unsanitizedApiName: 'submit-compliance-walkthrough';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitComplianceWalkthrough: submitComplianceWalkthrough = {
  apiName: 'submitComplianceWalkthrough',
  type: 'action',
  unsanitizedApiName: 'submit-compliance-walkthrough',
  osdkMetadata: $osdkMetadata,
};

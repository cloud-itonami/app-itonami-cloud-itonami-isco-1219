import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateEngagement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    endTimestamp: {
      displayName: 'EndTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    engagedEntityName: {
      displayName: 'EngagedEntityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    engagementId: {
      displayName: 'EngagementId';
      multiplicity: false;
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    monthlyFeeAmount: {
      displayName: 'MonthlyFeeAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    serviceScope: {
      displayName: 'ServiceScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startTimestamp: {
      displayName: 'StartTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates a new practice engagement record for a small-business entity, establishing the service scope and governance boundaries.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly engagedEntityName: ActionParam.PrimitiveType<'string'>;

    readonly engagementId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly monthlyFeeAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly serviceScope: ActionParam.PrimitiveType<'string'>;

    readonly startTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new practice engagement record for a small-business entity, establishing the service scope and governance boundaries.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateEngagement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateEngagement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new practice engagement record for a small-business entity, establishing the service scope and governance boundaries.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [endTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} engagedEntityName
 * @param {ActionParam.PrimitiveType<"string">} engagementId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} [monthlyFeeAmount]
 * @param {ActionParam.PrimitiveType<"string">} serviceScope
 * @param {ActionParam.PrimitiveType<"timestamp">} startTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateEngagement extends ActionDefinition<initiateEngagement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateEngagement';
    description: 'Creates a new practice engagement record for a small-business entity, establishing the service scope and governance boundaries.';
    displayName: 'Initiate Engagement';
    modifiedEntities: {
      PracticeEngagement: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateEngagement.ParamsDefinition;
    rid: 'ri.action.initiate-engagement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-engagement';

    signatures: initiateEngagement.Signatures;
  };
  apiName: 'initiateEngagement';
  type: 'action';
  unsanitizedApiName: 'initiate-engagement';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateEngagement: initiateEngagement = {
  apiName: 'initiateEngagement',
  type: 'action',
  unsanitizedApiName: 'initiate-engagement',
  osdkMetadata: $osdkMetadata,
};

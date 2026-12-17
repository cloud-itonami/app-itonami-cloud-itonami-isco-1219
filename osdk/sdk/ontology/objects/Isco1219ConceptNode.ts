import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Isco1219SchemeEntry } from './Isco1219SchemeEntry.js';
import type { Isco1219CrosswalkEdge } from './Isco1219CrosswalkEdge.js';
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

export namespace Isco1219ConceptNode {
  export type PropertyKeys =
    | 'canonicalLabel'
    | 'canonicalTargetId'
    | 'classificationCode'
    | 'conceptNodeId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hierarchyDepth'
    | 'ontologyVerificationState'
    | 'parentConceptCode'
    | 'repositoryAnchorId'
    | 'schemeEntryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly crosswalkEdges: Isco1219CrosswalkEdge.ObjectSet;
    readonly schemeEntry: $SingleLinkAccessor<Isco1219SchemeEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalLabel'
     */
    readonly canonicalLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClassificationCode'
     */
    readonly classificationCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConceptNodeId'
     */
    readonly conceptNodeId: $PropType['string'];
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
     *   display name: 'HierarchyDepth'
     */
    readonly hierarchyDepth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParentConceptCode'
     */
    readonly parentConceptCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemeEntryId'
     */
    readonly schemeEntryId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Isco1219ConceptNode, Isco1219ConceptNode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Isco1219ConceptNode.Props = keyof Isco1219ConceptNode.Props,
  > = $Osdk.Instance<Isco1219ConceptNode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Isco1219ConceptNode.Props = keyof Isco1219ConceptNode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Isco1219ConceptNode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Isco1219ConceptNode';
  primaryKeyApiName: 'conceptNodeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Isco1219ConceptNode.ObjectSet;
    props: Isco1219ConceptNode.Props;
    linksType: Isco1219ConceptNode.Links;
    strictProps: Isco1219ConceptNode.StrictProps;
    requiredProps: 'conceptNodeId';
    apiName: 'Isco1219ConceptNode';
    description: 'Deterministic classification node implementing oac.ShokugyoGyoseiBunrui.';
    displayName: 'ISCO-1219 Concept Node';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      crosswalkEdges: $ObjectMetadata.Link<Isco1219CrosswalkEdge, true>;
      schemeEntry: $ObjectMetadata.Link<Isco1219SchemeEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'conceptNodeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalLabel'
       */
      canonicalLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClassificationCode'
       */
      classificationCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConceptNodeId'
       */
      conceptNodeId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'HierarchyDepth'
       */
      hierarchyDepth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentConceptCode'
       */
      parentConceptCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemeEntryId'
       */
      schemeEntryId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Isco1219ConceptNode';
    status: 'ACTIVE';
    titleProperty: 'conceptNodeId';
    type: 'object';
    visibility: undefined;
  };
}

export const Isco1219ConceptNode = {
  type: 'object',
  apiName: 'Isco1219ConceptNode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'conceptNodeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Isco1219ConceptNode',
  },
} satisfies Isco1219ConceptNode & { internalDoNotUseMetadata: { rid: string } } as Isco1219ConceptNode;

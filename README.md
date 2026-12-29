# Kubernetes Field Explorer

A static, offline-capable reference for Kubernetes API-resource fields and Kubernetes configuration schemas.

## Data sets

### 1. API resources (existing data set)

The original resource data remains embedded in `index.html`. It is an exported snapshot generated from `kubectl explain --recursive` against a Kubernetes cluster. Its coverage is therefore the API resources and CRDs available in the cluster/version used to create that export. It is not a universal catalogue of every Kubernetes API or every component configuration file.

### 2. Configuration APIs (supplemental data set)

`config-data.js` adds a second, separately maintained data set. It is loaded locally by the page and merged into the same search and tree UI; it does not replace or rewrite the exported resource snapshot.

The initial curated set covers:

- kubeconfig v1 (`Config`)
- kubelet `KubeletConfiguration` v1beta1
- kube-proxy `KubeProxyConfiguration` v1alpha1
- kubeadm v1beta4 configuration document families
- kube-scheduler `KubeSchedulerConfiguration` v1
- kube-apiserver configuration document families (v1)

Each entry records its schema version, category, source, and official reference URL. Field nodes support nested children, type, required status, enum values, and a short explanation. Use the **reference** action for configuration entries; `kubectl explain` does not describe these component configuration APIs.

**Coverage note:** this first supplemental release is a curated navigable subset, not a claim that every field in every upstream configuration type has been transcribed. The official reference link on each entry remains authoritative for fields not yet represented here. In particular, kubeadm's document kinds and several component sections are intentionally surfaced at a high level and need deeper expansion.

## YAML Help

The `/help/` subsection provides a browser-side YAML syntax checker and formatter for single- and multi-document YAML. It reports parser errors with line/column details when available, flags common indentation hazards (including tabs), and formats valid YAML using a selected indentation width. Formatting is deliberately separate from validation: it does not guess how to repair structurally invalid YAML or invent Kubernetes fields.

The checker uses js-yaml 4.1.0 from jsDelivr, so the YAML Help page currently needs an internet connection to load its parser. The rest of the field explorer remains static and offline-capable.

## Where the authoritative data comes from

The Kubernetes project publishes a dedicated **Configuration APIs** reference for formats used by kubelet, kube-apiserver, kube-scheduler, kubeconfig, kubeadm and other tools/components. These are often called “unpublished APIs” because they are not ordinary REST resources served by the cluster API server.

- [Kubernetes Configuration APIs index](https://kubernetes.io/docs/reference/config-api/)
- [Kubernetes kubeconfig v1 reference](https://kubernetes.io/docs/reference/config-api/kubeconfig.v1/)
- [Kubernetes kubelet v1beta1 reference](https://kubernetes.io/docs/reference/config-api/kubelet-config.v1beta1/)
- [Kubernetes kube-proxy v1alpha1 reference](https://kubernetes.io/docs/reference/config-api/kube-proxy-config.v1alpha1/)
- [Kubernetes kubeadm v1beta4 reference](https://kubernetes.io/docs/reference/config-api/kubeadm-config.v1beta4/)
- [Kubernetes scheduler v1 reference](https://kubernetes.io/docs/reference/config-api/kube-scheduler-config.v1/)
- [Kubernetes API server v1 reference](https://kubernetes.io/docs/reference/config-api/apiserver-config.v1/)

The Kubernetes documentation explains how these references are generated: the upstream `kubernetes-sigs/reference-docs` `genref` tool reads the components' Go configuration types and renders the reference documentation. This is the preferred source for future expansion; avoid guessing fields from example YAML or copying arbitrary blog posts.

- [How Kubernetes generates Config API reference docs](https://kubernetes.io/docs/contribute/generate-ref-docs/config-api/)
- [kubernetes-sigs/reference-docs](https://github.com/kubernetes-sigs/reference-docs)

## Updating / extending the supplemental data

1. Check the relevant page in the official Configuration APIs index and select the intended Kubernetes/schema version.
2. Read the corresponding generated reference and, when a field needs clarification, follow the linked upstream Go type/source.
3. Add or update the matching entry in `config-data.js`. Preserve the tree node shape:
   `{ name, type, description, required, enum, children }`.
4. Set `version`, `category`, `source`, and `docsUrl` on the top-level entry. Do not mix fields from different schema versions in one tree.
5. Verify nested object/list structures and enum values against the upstream reference. Mark required only where the schema/reference says so; do not infer requiredness from sample YAML.
6. Keep the existing `k8s-data` export unchanged unless intentionally refreshing the API-resource snapshot.

The supplemental file is a plain JavaScript data bundle and is loaded as a sibling file, so the application remains static and requires no backend or live cluster connection.

## Safety

Do not upload or embed a real kubeconfig containing tokens, passwords, client private keys, certificates, or other credentials. This explorer documents the *shape* of the configuration; it does not need live credentials. Kubernetes warns that an untrusted kubeconfig can execute external credential plugins or expose local files. Only use kubeconfig files from trusted sources.

## License / attribution

Kubernetes documentation and upstream schema definitions are maintained by the Kubernetes project. Consult the linked upstream project and documentation for their applicable licensing and attribution requirements. The curated `config-data.js` content is a manually maintained derivative reference and should be kept aligned with the stated upstream versions.

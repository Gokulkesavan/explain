/* Supplemental Kubernetes configuration schemas.
 * Curated from the Kubernetes project's published Config API reference and
 * corresponding upstream Go API types. Existing kubectl-explain data is untouched.
 * Schema versions are explicit; this is not a live-cluster export.
 */
(() => {
  const leaf = (name, type, description, required = false, enumValues = null) =>
    ({name, type, description, required, enum: enumValues, children: []});
  const obj = (name, type, description, children = [], required = false) =>
    ({name, type, description, required, enum: null, children});
  const arr = (name, type, description, children = [], required = false) =>
    ({name, type, description, required, enum: null, children});
  const str = (name, description, required = false, values = null) =>
    leaf(name, "string", description, required, values);
  const bool = (name, description) => leaf(name, "boolean", description);
  const integer = (name, description) => leaf(name, "integer", description);
  const map = (name, type, description) => leaf(name, type, description);
  const fields = (items) => items;
  window.K8S_CONFIG_DATA = {
    "config-kubeconfig": {
      kind: "Config", version: "v1",
      description: "Client-side cluster access configuration: clusters, users, contexts and the selected context. This is a published Kubernetes Config API, not a resource served by the cluster API. Source: Kubernetes Config API reference.",
      category: "Configuration API", docsUrl: "https://kubernetes.io/docs/reference/config-api/kubeconfig.v1/",
      source: "Kubernetes published Config API reference",
      fields: fields([
        str("apiVersion", "Configuration API version. For this schema, use v1.", true),
        str("kind", "Object kind. The kubeconfig root object uses Config.", true, "Config"),
        obj("preferences", "Preferences", "Client preferences. Currently reserved and normally empty."),
        arr("clusters", "[]NamedCluster", "Named cluster connection definitions.", [
          str("name", "Unique name used to reference this cluster.", true),
          obj("cluster", "Cluster", "Connection details for the Kubernetes API server.", [
            str("server", "URL of the Kubernetes API server.", true),
            str("tls-server-name", "Expected server name for TLS verification; overrides the hostname used in the server URL."),
            str("insecure-skip-tls-verify", "Disables certificate validation. Avoid in production because it weakens TLS security."),
            str("certificate-authority", "Path to the certificate-authority file."),
            str("certificate-authority-data", "PEM-encoded certificate authority data, base64-encoded in kubeconfig."),
            str("proxy-url", "Proxy URL used to reach this cluster."),
            str("disable-compression", "Disables response compression for requests to this cluster.")
          ], true)
        ]),
        arr("users", "[]NamedAuthInfo", "Named authentication identities. Credentials are stored here or obtained through an exec plugin.", [
          str("name", "Unique user/identity name.", true),
          obj("user", "AuthInfo", "Authentication configuration for this identity.", [
            str("token", "Bearer token used for authentication."),
            str("tokenFile", "Path to a file containing a bearer token; read periodically."),
            str("client-certificate", "Path to the client TLS certificate file."),
            str("client-certificate-data", "PEM-encoded client certificate data."),
            str("client-key", "Path to the client private key file."),
            str("client-key-data", "PEM-encoded client private key data."),
            str("username", "Basic-auth username. Deprecated and discouraged."),
            str("password", "Basic-auth password. Deprecated and discouraged."),
            str("as", "Impersonated user name."),
            arr("as-groups", "[]string", "Groups to use for impersonation.", [str("group", "An impersonated group name.")]),
            map("as-user-extra", "map[string][]string", "Additional impersonation attributes."),
            obj("exec", "ExecConfig", "External credential plugin configuration. The command is executed by kubectl; only use trusted kubeconfig files.", [
              str("apiVersion", "ExecCredential API version returned by the plugin.", true),
              str("command", "Executable invoked to obtain credentials.", true),
              arr("args", "[]string", "Arguments passed to the executable.", [str("arg", "One command-line argument.")]),
              arr("env", "[]ExecEnvVar", "Environment variables passed to the plugin.", [
                str("name", "Environment variable name.", true),
                str("value", "Environment variable value.")
              ]),
              str("installHint", "Message displayed when the executable is missing."),
              bool("provideClusterInfo", "Whether cluster information is provided to the plugin."),
              str("interactiveMode", "Whether the plugin may use stdin.", false, "Never, IfAvailable, Always"),
              obj("config", "runtime.Object", "Optional plugin-specific configuration passed through to the executable.")
            ]),
            obj("auth-provider", "AuthProviderConfig", "Legacy authentication provider configuration. Deprecated; prefer exec plugins.", [
              str("name", "Authentication provider name."),
              map("config", "map[string]string", "Provider-specific settings.")
            ])
          ], true)
        ]),
        arr("contexts", "[]NamedContext", "Named combinations of cluster, user and namespace.", [
          str("name", "Unique context name.", true),
          obj("context", "Context", "Cluster/user selection and default namespace.", [
            str("cluster", "Name of a cluster entry in clusters.", true),
            str("user", "Name of a user entry in users."),
            str("namespace", "Default namespace for commands using this context."),
            arr("extensions", "[]NamedExtension", "Context-specific extension data.", [
              str("name", "Extension name.", true),
              obj("extension", "runtime.Object", "Extension payload.")
            ])
          ], true)
        ]),
        str("current-context", "Name of the context kubectl uses by default."),
        arr("extensions", "[]NamedExtension", "Top-level extension data.", [
          str("name", "Extension name.", true),
          obj("extension", "runtime.Object", "Extension payload.")
        ])
      ])
    },
    "config-kubelet": {
      kind: "KubeletConfiguration", version: "v1beta1",
      description: "Structured configuration consumed by the kubelet. The schema is versioned independently from the cluster API. Source: Kubernetes kubelet Config API reference.",
      category: "Component configuration", docsUrl: "https://kubernetes.io/docs/reference/config-api/kubelet-config.v1beta1/",
      source: "Kubernetes published Config API reference",
      fields: fields([
        str("apiVersion", "Configuration API version: kubelet.config.k8s.io/v1beta1.", true),
        str("kind", "Object kind: KubeletConfiguration.", true, "KubeletConfiguration"),
        str("staticPodPath", "Path to the directory containing static Pod manifests."),
        str("syncFrequency", "Maximum interval between synchronizing the running state and the desired state."),
        str("fileCheckFrequency", "Frequency for checking the configured file source."),
        str("httpCheckFrequency", "Frequency for checking the HTTP source."),
        str("address", "IP address on which the kubelet serves its HTTP endpoint."),
        integer("port", "Port for the kubelet API endpoint."),
        integer("readOnlyPort", "Read-only port. A value of zero disables the insecure read-only endpoint."),
        bool("enableServer", "Enables the kubelet server."),
        obj("authentication", "KubeletAuthentication", "Authentication settings for kubelet API requests.", [
          obj("anonymous", "AnonymousAuth", "Controls unauthenticated requests.", [bool("enabled", "Whether anonymous requests are allowed.")]),
          obj("webhook", "WebhookAuth", "Webhook token authentication.", [
            bool("enabled", "Enables webhook token authentication."),
            str("cacheTTL", "Duration for caching webhook authentication responses.")
          ]),
          obj("x509", "X509Auth", "Client certificate authentication.", [
            str("clientCAFile", "CA bundle used to verify client certificates.")
          ])
        ]),
        obj("authorization", "KubeletAuthorization", "Authorization mode and webhook cache settings.", [
          str("mode", "Authorization mode.", false, "AlwaysAllow, Webhook"),
          str("webhook", "Webhook authorization settings."),
          str("cacheAuthorizedTTL", "Cache duration for authorized webhook decisions."),
          str("cacheUnauthorizedTTL", "Cache duration for unauthorized webhook decisions.")
        ]),
        str("clusterDomain", "DNS domain configured for Pods."),
        arr("clusterDNS", "[]string", "Cluster DNS server IP addresses.", [str("ip", "DNS server IP address.")]),
        integer("maxPods", "Maximum number of Pods that can run on this node."),
        integer("podPidsLimit", "Per-Pod PID limit; negative values may disable the limit depending on platform."),
        str("resolvConf", "Path to the resolver configuration file used for Pods."),
        str("cgroupDriver", "Cgroup driver used by the kubelet.", false, "cgroupfs, systemd"),
        str("containerRuntimeEndpoint", "CRI endpoint used to communicate with the container runtime."),
        bool("serializeImagePulls", "Whether image pulls are serialized."),
        integer("registryPullQPS", "Maximum registry image-pull QPS; zero disables the limit."),
        integer("registryBurst", "Burst allowance for registry image pulls."),
        integer("eventRecordQPS", "Maximum event creation QPS."),
        integer("eventBurst", "Burst allowance for event creation."),
        str("tlsCertFile", "Path to the kubelet serving TLS certificate."),
        str("tlsPrivateKeyFile", "Path to the kubelet serving TLS private key."),
        bool("rotateCertificates", "Whether kubelet client certificates are rotated."),
        bool("serverTLSBootstrap", "Requests a serving certificate through the certificates API."),
        map("systemReserved", "map[string]string", "Resource reservations for OS/system daemons, e.g. cpu and memory."),
        map("kubeReserved", "map[string]string", "Resource reservations for Kubernetes system daemons."),
        map("evictionHard", "map[string]string", "Hard eviction thresholds; map keys are resource signals."),
        map("evictionSoft", "map[string]string", "Soft eviction thresholds; map keys are resource signals."),
        map("evictionSoftGracePeriod", "map[string]string", "Grace periods associated with soft eviction thresholds."),
        integer("shutdownGracePeriod", "Grace period for graceful node shutdown."),
        integer("shutdownGracePeriodCriticalPods", "Grace period reserved for critical Pods during node shutdown."),
        obj("memorySwap", "MemorySwapConfiguration", "Swap behavior configuration.", [
          str("swapBehavior", "Swap behavior on this node.", false, "NoSwap, LimitedSwap")
        ]),
        map("featureGates", "map[string]bool", "Feature gates enabled or disabled for kubelet.")
      ])
    },
    "config-kube-proxy": {
      kind: "KubeProxyConfiguration", version: "v1alpha1",
      description: "Configuration for kube-proxy networking and service forwarding. Source: Kubernetes kube-proxy Config API reference.",
      category: "Component configuration", docsUrl: "https://kubernetes.io/docs/reference/config-api/kube-proxy-config.v1alpha1/",
      source: "Kubernetes published Config API reference",
      fields: fields([
        str("apiVersion", "Configuration API version: kubeproxy.config.k8s.io/v1alpha1.", true),
        str("kind", "Object kind: KubeProxyConfiguration.", true, "KubeProxyConfiguration"),
        obj("clientConnection", "ClientConnectionConfiguration", "Client connection settings for the API server.", [
          str("kubeconfig", "Path to the kubeconfig used to connect to the API server."),
          str("acceptContentTypes", "Accepted content types for API requests."),
          str("contentType", "Content type used for API requests."),
          integer("qps", "Maximum queries per second to the API server."),
          integer("burst", "Burst allowance for API requests.")
        ]),
        str("bindAddress", "Primary address on which kube-proxy binds."),
        str("healthzBindAddress", "Address and port used by the health endpoint."),
        str("metricsBindAddress", "Address and port used by the metrics endpoint."),
        str("hostnameOverride", "Node name override used by kube-proxy."),
        str("clusterCIDR", "CIDR range used to detect traffic from Pods."),
        str("mode", "Proxy implementation mode.", false, "iptables, ipvs, nftables, winkernel"),
        str("portRange", "Port range used for ephemeral ports."),
        str("detectLocalMode", "Strategy used to determine whether traffic originates from the local node.", false, "ClusterCIDR, NodeCIDR, BridgeInterface, InterfaceName"),
        arr("nodePortAddresses", "[]string", "CIDR blocks used to constrain NodePort addresses.", [str("cidr", "NodePort address CIDR.")]),
        obj("iptables", "KubeProxyIPTablesConfiguration", "iptables-specific behavior.", [
          bool("masqueradeAll", "Masquerade all traffic requiring SNAT."),
          str("masqueradeBit", "iptables mark bit used for masquerading."),
          str("minSyncPeriod", "Minimum interval between iptables rule synchronizations."),
          str("syncPeriod", "Interval between full iptables rule synchronizations.")
        ]),
        obj("ipvs", "KubeProxyIPVSConfiguration", "IPVS-specific behavior.", [
          str("scheduler", "IPVS scheduler algorithm."),
          str("excludeCIDRs", "CIDRs excluded from IPVS proxied traffic."),
          str("minSyncPeriod", "Minimum interval between IPVS rule synchronizations."),
          str("syncPeriod", "Interval between full IPVS rule synchronizations."),
          str("strictARP", "Enables strict ARP behavior for load-balancer implementations.")
        ]),
        obj("nftables", "KubeProxyNFTablesConfiguration", "nftables-specific behavior.", [
          str("masqueradeAll", "Whether all traffic requiring SNAT is masqueraded."),
          str("masqueradeBit", "Firewall mark bit used for masquerading."),
          str("minSyncPeriod", "Minimum interval between nftables rule synchronizations."),
          str("syncPeriod", "Interval between full nftables rule synchronizations.")
        ]),
        obj("conntrack", "KubeProxyConntrackConfiguration", "Conntrack table and timeout tuning.", [
          integer("maxPerCore", "Maximum conntrack entries per CPU core."),
          integer("min", "Minimum conntrack table size."),
          str("tcpEstablishedTimeout", "Timeout for established TCP conntrack entries."),
          str("tcpCloseWaitTimeout", "Timeout for TCP CLOSE_WAIT conntrack entries.")
        ]),
        obj("logging", "LoggingConfiguration", "Structured logging options."),
        map("featureGates", "map[string]bool", "Feature gates enabled or disabled for kube-proxy.")
      ])
    },
    "config-kubeadm": {
      kind: "kubeadm configuration documents", version: "v1beta4",
      description: "kubeadm accepts multiple YAML documents, each with its own apiVersion and kind. This entry groups the common Init, Cluster, Join, Reset and Upgrade configuration shapes. Source: Kubernetes kubeadm Config API reference.",
      category: "Bootstrap configuration", docsUrl: "https://kubernetes.io/docs/reference/config-api/kubeadm-config.v1beta4/",
      source: "Kubernetes published Config API reference",
      fields: fields([
        str("apiVersion", "Configuration API version: kubeadm.k8s.io/v1beta4.", true),
        str("kind", "Document kind; the supported kind depends on the kubeadm command.", true, "InitConfiguration, ClusterConfiguration, JoinConfiguration, ResetConfiguration, UpgradeConfiguration"),
        obj("InitConfiguration", "InitConfiguration", "Input to kubeadm init.", [
          obj("bootstrapTokens", "[]BootstrapToken", "Bootstrap tokens created during initialization.", [
            str("token", "Bootstrap token value."),
            str("description", "Human-readable token description."),
            arr("usages", "[]string", "Token usages.", [str("usage", "A token usage.")]),
            arr("groups", "[]string", "Groups assigned to authenticated bootstrap tokens.", [str("group", "A bootstrap group.")]),
            str("ttl", "Token time to live.")
          ]),
          obj("nodeRegistration", "NodeRegistrationOptions", "Settings for registering the local control-plane node.", [
            str("name", "Node name override."),
            str("criSocket", "CRI socket path."),
            arr("taints", "[]taint", "Taints applied to the node."),
            map("kubeletExtraArgs", "map[string]string", "Extra kubelet command-line arguments."),
            str("imagePullPolicy", "Image pull policy."),
            integer("imagePullSerial", "Controls serial image pulling.")
          ]),
          str("localAPIEndpoint", "API endpoint advertised by the local control-plane node."),
          str("certificateKey", "Key used to encrypt shared control-plane certificates.")
        ]),
        obj("ClusterConfiguration", "ClusterConfiguration", "Cluster-wide settings used by kubeadm init and upgrade.", [
          str("kubernetesVersion", "Kubernetes version for the control plane."),
          str("controlPlaneEndpoint", "Stable DNS name or IP:port for the control plane."),
          str("imageRepository", "Container image repository."),
          integer("etcd", "Etcd configuration."),
          str("networking", "Cluster network configuration."),
          str("certificatesDir", "Directory for Kubernetes PKI assets."),
          str("clusterName", "Cluster name."),
          str("featureGates", "Feature gates for kubeadm-managed components."),
          str("apiServer", "API server extra arguments, certificates and timeout settings."),
          str("controllerManager", "Controller-manager extra arguments and extra volumes."),
          str("scheduler", "Scheduler extra arguments and extra volumes."),
          str("dns", "DNS add-on configuration."),
          str("proxy", "kube-proxy configuration.")
        ]),
        obj("JoinConfiguration", "JoinConfiguration", "Input to kubeadm join.", [
          str("discovery", "How the joining node discovers and verifies the cluster."),
          str("nodeRegistration", "Node registration settings."),
          str("controlPlane", "Optional control-plane join settings."),
          str("caCertPath", "Path to the cluster CA certificate.")
        ]),
        obj("ResetConfiguration", "ResetConfiguration", "Input to kubeadm reset.", [
          str("criSocket", "CRI socket path."),
          str("cleanupTmpDir", "Whether to clean the temporary directory."),
          str("certificateDir", "Certificate directory.")
        ]),
        obj("UpgradeConfiguration", "UpgradeConfiguration", "Input to kubeadm upgrade.", [
          str("apply", "Upgrade apply settings."),
          str("node", "Upgrade node settings."),
          str("plan", "Upgrade plan settings.")
        ])
      ])
    },
    "config-scheduler": {
      kind: "KubeSchedulerConfiguration", version: "v1",
      description: "Configuration for kube-scheduler profiles, leader election, client connections and plugin configuration. Source: Kubernetes scheduler Config API reference.",
      category: "Component configuration", docsUrl: "https://kubernetes.io/docs/reference/config-api/kube-scheduler-config.v1/",
      source: "Kubernetes published Config API reference",
      fields: fields([
        str("apiVersion", "Configuration API version: kubescheduler.config.k8s.io/v1.", true),
        str("kind", "Object kind: KubeSchedulerConfiguration.", true, "KubeSchedulerConfiguration"),
        integer("parallelism", "Number of scheduling operations that may run concurrently."),
        str("leaderElection", "Leader election configuration."),
        str("clientConnection", "API server client connection configuration."),
        str("healthzBindAddress", "Address and port for the health endpoint."),
        str("metricsBindAddress", "Address and port for the metrics endpoint."),
        arr("profiles", "[]KubeSchedulerProfile", "Scheduler profiles. Each profile can define a scheduler name, plugins and plugin arguments.", [
          str("schedulerName", "Name used by Pods to select this scheduler profile.", true),
          obj("plugins", "Plugins", "Plugin enablement and ordering for extension points."),
          arr("pluginConfig", "[]PluginConfig", "Plugin-specific configuration.", [
            str("name", "Plugin name.", true),
            obj("args", "runtime.Object", "Plugin-specific argument object.")
          ])
        ]),
        obj("percentageOfNodesToScore", "int32", "Percentage of nodes scored during scheduling."),
        map("featureGates", "map[string]bool", "Feature gates enabled or disabled for the scheduler.")
      ])
    },
    "config-apiserver": {
      kind: "API server configuration documents", version: "v1",
      description: "Published kube-apiserver configuration APIs, including authentication, authorization, admission and encryption configuration. These are component configuration documents, not normal cluster resources.",
      category: "Component configuration", docsUrl: "https://kubernetes.io/docs/reference/config-api/apiserver-config.v1/",
      source: "Kubernetes published Config API reference",
      fields: fields([
        str("apiVersion", "Configuration API version: apiserver.config.k8s.io/v1.", true),
        str("kind", "Configuration document kind.", true, "AuthenticationConfiguration, AuthorizationConfiguration, EncryptionConfiguration, AdmissionConfiguration, TracingConfiguration"),
        obj("AuthenticationConfiguration", "AuthenticationConfiguration", "API server authentication configuration.", [
          arr("jwt", "[]JWTAuthenticator", "JWT authenticators.", [
            str("issuer", "JWT issuer configuration."),
            str("audiences", "Accepted JWT audiences."),
            str("claimMappings", "Mappings from JWT claims to user attributes."),
            str("claimValidationRules", "Rules validating JWT claims."),
            str("userValidationRules", "Rules validating the mapped user.")
          ]),
          obj("anonymous", "AnonymousAuthConfig", "Anonymous request authentication behavior.", [
            bool("enabled", "Whether anonymous authentication is enabled."),
            arr("conditions", "[]Condition", "Conditions under which anonymous authentication is allowed.")
          ])
        ]),
        obj("AuthorizationConfiguration", "AuthorizationConfiguration", "API server authorization configuration.", [
          arr("authorizers", "[]AuthorizerConfiguration", "Ordered authorizer chain.", [
            str("type", "Authorizer type.", true, "Webhook, RBAC, Node, ABAC"),
            str("name", "Unique authorizer name.", true),
            obj("webhook", "WebhookConfiguration", "Webhook authorizer settings.")
          ])
        ]),
        obj("EncryptionConfiguration", "EncryptionConfiguration", "At-rest encryption providers and resource selection.", [
          arr("resources", "[]ResourceConfiguration", "Resources covered by an encryption provider.", [
            arr("resources", "[]string", "Resource names or groups covered by this provider.", [str("resource", "Resource identifier.")]),
            arr("providers", "[]ProviderConfiguration", "Ordered encryption/decryption providers.", [
              obj("aescbc", "AES-CBC", "AES-CBC encryption provider."),
              obj("aesgcm", "AES-GCM", "AES-GCM encryption provider."),
              obj("secretbox", "Secretbox", "Secretbox encryption provider."),
              obj("identity", "Identity", "Identity/no-op provider."),
              obj("kms", "KMS", "KMS provider configuration.")
            ])
          ])
        ]),
        obj("AdmissionConfiguration", "AdmissionConfiguration", "Admission plugin configuration files.")
      ])
    }
  };
})();
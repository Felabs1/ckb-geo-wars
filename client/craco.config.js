// craco.config.js
const webpack = require('webpack');

module.exports = {
    webpack: {
        configure: (webpackConfig) => {
            // 添加扩展名解析，以解决没有写完整扩展名的问题
            webpackConfig.resolve.extensions = [
                ...(webpackConfig.resolve.extensions || []),
                ".ts",
                ".tsx",
                ".js",
                ".jsx",
            ];

            // 针对 'stream' 的 fallback 配置
            webpackConfig.resolve.fallback = {
                ...webpackConfig.resolve.fallback,
                "stream": require.resolve("stream-browserify"),
            };

            // Skip source-map-loader for node_modules — published packages often
            // reference source files (e.g. @nervosnetwork/ckb-sdk-utils) that aren't
            // included in the npm tarball, which floods the console with warnings.
            webpackConfig.module.rules.forEach((rule) => {
                const usesSourceMapLoader =
                    (rule.loader &&
                        String(rule.loader).includes("source-map-loader")) ||
                    (Array.isArray(rule.use) &&
                        rule.use.some(
                            (use) =>
                                use.loader &&
                                String(use.loader).includes("source-map-loader")
                        ));

                if (usesSourceMapLoader) {
                    rule.exclude = /node_modules/;
                }
            });

            return webpackConfig;
        },
        plugins: {
            add: [
                new webpack.ProvidePlugin({
                    Buffer: ['buffer', 'Buffer'],
                }),
            ],
        },
    },
};

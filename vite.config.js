import {defineConfig} from 'vite';
import jahiaFederationPlugin from '@jahia/vite-federation-plugin';
import sbom from 'rollup-plugin-sbom';

export default defineConfig({
    build: {
        outDir: 'src/main/resources/javascript/apps'
    },
    css: {
        modules: {
            // Same class name pattern as the webpack build (css-loader localIdentName)
            generateScopedName: '[name]__[local]--[hash:base64:5]'
        }
    },
    plugins: [
        jahiaFederationPlugin({
            exposes: {
                './init': './src/javascript/init.js'
            }
        }),
        sbom({specVersion: '1.4', outDir: 'bom'})
    ]
});

// vite.config.ts
import { defineConfig } from "file:///D:/upWork/project/node_modules/vite/dist/node/index.js";
import react from "file:///D:/upWork/project/node_modules/@vitejs/plugin-react/dist/index.mjs";
var vite_config_default = defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ["lucide-react"]
  },
  server: {
    proxy: {
      "/api": {
        target: "https://secrab.store/wp-json/wp/v2",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
        configure: (proxy) => {
          proxy.on("proxyReq", (proxyReq, req, res, options) => {
            const consumerKey = "ck_0c44f51c43b4b8909f0b0063536740d28c5eda5e";
            const consumerSecret = "cs_10cbacb3234de89cd12b1f0e6a3695b8ccd83e0a";
            const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString("base64");
            proxyReq.setHeader("Authorization", `Basic ${auth}`);
          });
          proxy.on("proxyRes", (proxyRes, req, res) => {
            let body = [];
            proxyRes.on("data", (chunk) => {
              body.push(chunk);
            });
            proxyRes.on("end", () => {
              const responseBody = Buffer.concat(body).toString();
            });
          });
        },
        onProxyRes: (proxyRes, req, res) => {
          res.setHeader("Access-Control-Allow-Origin", "*");
          res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
          res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
        }
      },
      "/swftbox": {
        target: "https://staging.integrator.swftbox.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/swftbox/, ""),
        configure: (proxy) => {
          proxy.on("proxyReq", (proxyReq, req, res, options) => {
          });
          proxy.on("proxyRes", (proxyRes, req, res) => {
          });
        }
      }
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFx1cFdvcmtcXFxccHJvamVjdFwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiRDpcXFxcdXBXb3JrXFxcXHByb2plY3RcXFxcdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0Q6L3VwV29yay9wcm9qZWN0L3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSc7XG5pbXBvcnQgcmVhY3QgZnJvbSAnQHZpdGVqcy9wbHVnaW4tcmVhY3QnO1xuXG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcbiAgcGx1Z2luczogW3JlYWN0KCldLFxuICBvcHRpbWl6ZURlcHM6IHtcbiAgICBleGNsdWRlOiBbJ2x1Y2lkZS1yZWFjdCddLFxuICB9LFxuICBzZXJ2ZXI6IHtcbiAgICBwcm94eToge1xuICAgICAgICAnL2FwaSc6IHtcbiAgICAgICAgICAgIHRhcmdldDogJ2h0dHBzOi8vc2VjcmFiLnN0b3JlL3dwLWpzb24vd3AvdjInLFxuICAgICAgICAgICAgY2hhbmdlT3JpZ2luOiB0cnVlLFxuICAgICAgICAgICAgcmV3cml0ZTogKHBhdGgpID0+IHBhdGgucmVwbGFjZSgvXlxcL2FwaS8sICcnKSxcbiAgICAgICAgICAgIGNvbmZpZ3VyZTogKHByb3h5KSA9PiB7XG4gICAgICAgICAgICAgICAgcHJveHkub24oJ3Byb3h5UmVxJywgKHByb3h5UmVxLCByZXEsIHJlcywgb3B0aW9ucykgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBjb25zdW1lcktleSA9ICdja18wYzQ0ZjUxYzQzYjRiODkwOWYwYjAwNjM1MzY3NDBkMjhjNWVkYTVlJztcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgY29uc3VtZXJTZWNyZXQgPSAnY3NfMTBjYmFjYjMyMzRkZTg5Y2QxMmIxZjBlNmEzNjk1YjhjY2Q4M2UwYSc7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGF1dGggPSBCdWZmZXIuZnJvbShgJHtjb25zdW1lcktleX06JHtjb25zdW1lclNlY3JldH1gKS50b1N0cmluZygnYmFzZTY0Jyk7XG4gICAgICAgICAgICAgICAgICAgIHByb3h5UmVxLnNldEhlYWRlcignQXV0aG9yaXphdGlvbicsIGBCYXNpYyAke2F1dGh9YCk7XG5cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICBwcm94eS5vbigncHJveHlSZXMnLCAocHJveHlSZXMsIHJlcSwgcmVzKSA9PiB7XG5cbiAgICAgICAgICAgICAgICAgICAgbGV0IGJvZHkgPSBbXTtcbiAgICAgICAgICAgICAgICAgICAgcHJveHlSZXMub24oJ2RhdGEnLCAoY2h1bmspID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJvZHkucHVzaChjaHVuayk7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICBwcm94eVJlcy5vbignZW5kJywgKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcmVzcG9uc2VCb2R5ID0gQnVmZmVyLmNvbmNhdChib2R5KS50b1N0cmluZygpO1xuXG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIG9uUHJveHlSZXM6IChwcm94eVJlcywgcmVxLCByZXMpID0+IHtcbiAgICAgICAgICAgICAgICByZXMuc2V0SGVhZGVyKCdBY2Nlc3MtQ29udHJvbC1BbGxvdy1PcmlnaW4nLCAnKicpO1xuICAgICAgICAgICAgICAgIHJlcy5zZXRIZWFkZXIoJ0FjY2Vzcy1Db250cm9sLUFsbG93LU1ldGhvZHMnLCAnR0VULCBQT1NULCBQVVQsIERFTEVURSwgT1BUSU9OUycpO1xuICAgICAgICAgICAgICAgIHJlcy5zZXRIZWFkZXIoJ0FjY2Vzcy1Db250cm9sLUFsbG93LUhlYWRlcnMnLCAnQ29udGVudC1UeXBlLCBBdXRob3JpemF0aW9uJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgICcvc3dmdGJveCc6IHtcbiAgICAgICAgICAgIHRhcmdldDogJ2h0dHBzOi8vc3RhZ2luZy5pbnRlZ3JhdG9yLnN3ZnRib3guY29tJyxcbiAgICAgICAgICAgIGNoYW5nZU9yaWdpbjogdHJ1ZSxcbiAgICAgICAgICAgIHJld3JpdGU6IChwYXRoKSA9PiBwYXRoLnJlcGxhY2UoL15cXC9zd2Z0Ym94LywgJycpLFxuICAgICAgICAgICAgY29uZmlndXJlOiAocHJveHkpID0+IHtcbiAgICAgICAgICAgICAgcHJveHkub24oJ3Byb3h5UmVxJywgKHByb3h5UmVxLCByZXEsIHJlcywgb3B0aW9ucykgPT4ge1xuXG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICBwcm94eS5vbigncHJveHlSZXMnLCAocHJveHlSZXMsIHJlcSwgcmVzKSA9PiB7XG5cbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgIH0sXG59LFxufSk7XG5cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBMk8sU0FBUyxvQkFBb0I7QUFDeFEsT0FBTyxXQUFXO0FBR2xCLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQzFCLFNBQVMsQ0FBQyxNQUFNLENBQUM7QUFBQSxFQUNqQixjQUFjO0FBQUEsSUFDWixTQUFTLENBQUMsY0FBYztBQUFBLEVBQzFCO0FBQUEsRUFDQSxRQUFRO0FBQUEsSUFDTixPQUFPO0FBQUEsTUFDSCxRQUFRO0FBQUEsUUFDSixRQUFRO0FBQUEsUUFDUixjQUFjO0FBQUEsUUFDZCxTQUFTLENBQUMsU0FBUyxLQUFLLFFBQVEsVUFBVSxFQUFFO0FBQUEsUUFDNUMsV0FBVyxDQUFDLFVBQVU7QUFDbEIsZ0JBQU0sR0FBRyxZQUFZLENBQUMsVUFBVSxLQUFLLEtBQUssWUFBWTtBQUNsRCxrQkFBTSxjQUFjO0FBQ3BCLGtCQUFNLGlCQUFpQjtBQUN2QixrQkFBTSxPQUFPLE9BQU8sS0FBSyxHQUFHLFdBQVcsSUFBSSxjQUFjLEVBQUUsRUFBRSxTQUFTLFFBQVE7QUFDOUUscUJBQVMsVUFBVSxpQkFBaUIsU0FBUyxJQUFJLEVBQUU7QUFBQSxVQUV2RCxDQUFDO0FBQ0QsZ0JBQU0sR0FBRyxZQUFZLENBQUMsVUFBVSxLQUFLLFFBQVE7QUFFekMsZ0JBQUksT0FBTyxDQUFDO0FBQ1oscUJBQVMsR0FBRyxRQUFRLENBQUMsVUFBVTtBQUMzQixtQkFBSyxLQUFLLEtBQUs7QUFBQSxZQUNuQixDQUFDO0FBQ0QscUJBQVMsR0FBRyxPQUFPLE1BQU07QUFDckIsb0JBQU0sZUFBZSxPQUFPLE9BQU8sSUFBSSxFQUFFLFNBQVM7QUFBQSxZQUV0RCxDQUFDO0FBQUEsVUFDTCxDQUFDO0FBQUEsUUFDTDtBQUFBLFFBQ0EsWUFBWSxDQUFDLFVBQVUsS0FBSyxRQUFRO0FBQ2hDLGNBQUksVUFBVSwrQkFBK0IsR0FBRztBQUNoRCxjQUFJLFVBQVUsZ0NBQWdDLGlDQUFpQztBQUMvRSxjQUFJLFVBQVUsZ0NBQWdDLDZCQUE2QjtBQUFBLFFBQy9FO0FBQUEsTUFDSjtBQUFBLE1BQ0EsWUFBWTtBQUFBLFFBQ1IsUUFBUTtBQUFBLFFBQ1IsY0FBYztBQUFBLFFBQ2QsU0FBUyxDQUFDLFNBQVMsS0FBSyxRQUFRLGNBQWMsRUFBRTtBQUFBLFFBQ2hELFdBQVcsQ0FBQyxVQUFVO0FBQ3BCLGdCQUFNLEdBQUcsWUFBWSxDQUFDLFVBQVUsS0FBSyxLQUFLLFlBQVk7QUFBQSxVQUV0RCxDQUFDO0FBQ0QsZ0JBQU0sR0FBRyxZQUFZLENBQUMsVUFBVSxLQUFLLFFBQVE7QUFBQSxVQUU3QyxDQUFDO0FBQUEsUUFDSDtBQUFBLE1BQ0o7QUFBQSxJQUNKO0FBQUEsRUFDSjtBQUNBLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==

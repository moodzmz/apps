import { Navigate, useParams } from "react-router-dom";
import { concubineRoutes } from "@/screens/route/concubine-routes";
import NotFoundScreen from "@/screens/not-found/NotFoundScreen";
import ScriptedRouteScreen from "@/screens/route/ScriptedRouteScreen";

const RouteScreen = () => {
  const { routeId } = useParams();
  const route = routeId ? concubineRoutes[routeId] : undefined;

  if (!route) {
    return <NotFoundScreen />;
  }

  if (route.kind === "custom") {
    const CustomRoute = route.component;
    return <CustomRoute />;
  }

  if (route.kind === "ending") {
    return (
      <Navigate
        to="/gameover"
        replace
        state={{
          name: route.result.name,
          customDeath: route.result.customDeath,
        }}
      />
    );
  }

  return <ScriptedRouteScreen key={route.routeId} route={route} />;
};

export default RouteScreen;

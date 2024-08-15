import { Suspense, lazy } from "react";
import Loading from "../components/loading/Loading";

const LazyComponent = ({ path }) => {
  const LazyComponent = lazy(() => import(`../pages/${path}`));
  return (
    <Suspense fallback={<Loading />}>
      <LazyComponent />
    </Suspense>
  );
};

export default LazyComponent;

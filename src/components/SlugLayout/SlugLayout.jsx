import { Outlet, useParams } from 'react-router-dom';
import { getSlugs } from '../../api/apiQuestions';
import { useFetch } from '../../helpers/hooks/useFetch';

const SlugLayout = () => {
  const params = useParams();
  const { specializationSlug } = params;
  const { data: slugs } = useFetch(getSlugs, {
    specializationSlug,
    limit: 1000,
  });

  return <Outlet context={{ slugs, specializationSlug }} />;
};

export default SlugLayout;

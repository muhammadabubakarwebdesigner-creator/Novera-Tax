import {Navigate} from 'react-router-dom';
import {SERVICES_BY_SLUG} from '../data/services';
import {PageHead} from '../components/PageHead';
import {ServicePageLayout} from '../components/ServicePageLayout';

interface ServiceDetailPageProps {
  slug: string;
}

export function ServiceDetailPage({slug}: ServiceDetailPageProps) {
  const service = SERVICES_BY_SLUG.get(slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <>
      <PageHead
        title={`${service.name} | Novera Tax`}
        description={service.metaDescription}
        schemaType="Service"
        serviceName={service.name}
      />
      <ServicePageLayout service={service} />
    </>
  );
}

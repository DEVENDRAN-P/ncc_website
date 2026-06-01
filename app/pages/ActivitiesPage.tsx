import ActivitiesSection from '@/app/components/ActivitiesSection';
import CampsSection from '@/app/components/CampsSection';

export default function ActivitiesPage() {
  return (
    <>
      <div className="pt-16">
        <ActivitiesSection />
      </div>
      <CampsSection />
    </>
  );
}

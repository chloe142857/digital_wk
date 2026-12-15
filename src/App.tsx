/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { CORE_VALUES, SCHOOL_INFO } from './data/pledgeContent';
import { DeskEnvironment } from './components/DeskEnvironment';
import { PassportCover } from './components/PassportCover';
import { BookSpread } from './components/BookSpread';
import { ExplorationMap } from './components/ExplorationMap';
import { ValueDetailView } from './components/ValueDetailView';
import { BadgeCelebrationModal } from './components/BadgeCelebrationModal';
import { SignatureFormView, StudentInfo } from './components/SignatureFormView';
import { CertificateView } from './components/CertificateView';

type AppScreen = 'cover' | 'map' | 'value' | 'form' | 'certificate';

const INITIAL_STUDENT_INFO: StudentInfo = {
  grade: '',
  classNum: '',
  studentNum: '',
  name: '',
};

export default function App() {
  // Pure in-memory session state (no localStorage, sessionStorage, or network persistence)
  const [screen, setScreen] = useState<AppScreen>('cover');
  const [activeValueId, setActiveValueId] = useState<string>(CORE_VALUES[0].id);
  const [checkedPledgeIds, setCheckedPledgeIds] = useState<Record<string, boolean>>({});
  const [completedMissionIds, setCompletedMissionIds] = useState<Record<string, boolean>>({});
  const [earnedBadgeIds, setEarnedBadgeIds] = useState<string[]>([]);
  const [celebratingValueId, setCelebratingValueId] = useState<string | null>(null);
  const [studentInfo, setStudentInfo] = useState<StudentInfo>(INITIAL_STUDENT_INFO);
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);

  const activeValue =
    CORE_VALUES.find((v) => v.id === activeValueId) ?? CORE_VALUES[0];
  const celebratingValue =
    CORE_VALUES.find((v) => v.id === celebratingValueId) ?? null;

  const handleCompleteMission = (valueId: string) => {
    setCompletedMissionIds((prev) =>
      prev[valueId] ? prev : { ...prev, [valueId]: true }
    );
  };

  const handleTogglePledge = (valueId: string, pledgeId: string) => {
    const next = {
      ...checkedPledgeIds,
      [pledgeId]: !checkedPledgeIds[pledgeId],
    };
    setCheckedPledgeIds(next);

    const targetVal = CORE_VALUES.find((v) => v.id === valueId);
    if (targetVal) {
      const pledgeItems = targetVal.steps.flatMap((s) =>
        s.type === 'pledges' ? s.items : []
      );
      const allChecked =
        pledgeItems.length > 0 && pledgeItems.every((item) => next[item.id]);
      if (!allChecked) {
        setEarnedBadgeIds((earnedPrev) =>
          earnedPrev.filter((id) => id !== valueId)
        );
      }
    }
  };

  const handleClaimBadge = (valueId: string) => {
    setEarnedBadgeIds((prev) =>
      prev.includes(valueId) ? prev : [...prev, valueId]
    );
    setCelebratingValueId(valueId);
  };

  const handleRestart = () => {
    setScreen('cover');
    setActiveValueId(CORE_VALUES[0].id);
    setCheckedPledgeIds({});
    setCompletedMissionIds({});
    setEarnedBadgeIds([]);
    setCelebratingValueId(null);
    setStudentInfo(INITIAL_STUDENT_INFO);
    setSignatureDataUrl(null);
  };

  const getBackProps = (): { label?: string; action?: () => void } => {
    if (screen === 'map') {
      return { label: '표지로', action: () => setScreen('cover') };
    }
    if (screen === 'value') {
      return { label: '탐험 지도로', action: () => setScreen('map') };
    }
    if (screen === 'form') {
      return { label: '탐험 지도로', action: () => setScreen('map') };
    }
    if (screen === 'certificate') {
      return { label: '서명 수정', action: () => setScreen('form') };
    }
    return {};
  };

  const { label: backLabel, action: backAction } = getBackProps();
  const pageKey = screen === 'value' ? `value-${activeValue.id}` : screen;

  return (
    <DeskEnvironment>
      <AnimatePresence mode="wait">
        {screen === 'cover' ? (
          <PassportCover
            key="passport-cover"
            school={SCHOOL_INFO}
            values={CORE_VALUES}
            earnedBadgeIds={earnedBadgeIds}
            onStart={() => setScreen('map')}
          />
        ) : (
          <BookSpread
            key="passport-open"
            pageKey={pageKey}
            school={SCHOOL_INFO}
            values={CORE_VALUES}
            earnedBadgeIds={earnedBadgeIds}
            backLabel={backLabel}
            onBack={backAction}
          >
            {screen === 'map' && (
              <ExplorationMap
                school={SCHOOL_INFO}
                values={CORE_VALUES}
                earnedBadgeIds={earnedBadgeIds}
                checkedPledgeIds={checkedPledgeIds}
                completedMissionIds={completedMissionIds}
                onSelectValue={(valueId) => {
                  setActiveValueId(valueId);
                  setScreen('value');
                }}
                onGoToCertificateForm={() => setScreen('form')}
              />
            )}

            {screen === 'value' && (
              <ValueDetailView
                key={activeValue.id}
                value={activeValue}
                checkedPledgeIds={checkedPledgeIds}
                isMissionCompleted={Boolean(completedMissionIds[activeValue.id])}
                isEarned={earnedBadgeIds.includes(activeValue.id)}
                onCompleteMission={() => handleCompleteMission(activeValue.id)}
                onTogglePledge={(pledgeId) => handleTogglePledge(activeValue.id, pledgeId)}
                onClaimBadge={() => handleClaimBadge(activeValue.id)}
                onBackToMap={() => setScreen('map')}
              />
            )}

            {screen === 'form' && (
              <SignatureFormView
                school={SCHOOL_INFO}
                studentInfo={studentInfo}
                signatureDataUrl={signatureDataUrl}
                onChangeStudentInfo={setStudentInfo}
                onSubmitCertificate={(dataUrl) => {
                  setSignatureDataUrl(dataUrl);
                  setScreen('certificate');
                }}
              />
            )}

            {screen === 'certificate' && signatureDataUrl && (
              <CertificateView
                school={SCHOOL_INFO}
                values={CORE_VALUES}
                checkedPledgeIds={checkedPledgeIds}
                studentInfo={studentInfo}
                signatureDataUrl={signatureDataUrl}
                onEditInfo={() => setScreen('form')}
                onRestart={handleRestart}
              />
            )}
          </BookSpread>
        )}
      </AnimatePresence>

      {celebratingValue && (
        <BadgeCelebrationModal
          value={celebratingValue}
          allBadgesEarned={earnedBadgeIds.length === CORE_VALUES.length}
          onBackToMap={() => {
            setCelebratingValueId(null);
            setScreen('map');
          }}
          onGoToCertificateForm={() => {
            setCelebratingValueId(null);
            setScreen('form');
          }}
        />
      )}
    </DeskEnvironment>
  );
}

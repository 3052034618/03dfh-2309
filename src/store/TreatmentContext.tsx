import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import type { TreatmentInfo, CheckinRecord, PhotoRecord, SkinLevel } from '@/types';
import { mockTreatment } from '@/data/treatment';
import { mockCheckinRecords } from '@/data/checkin';
import { mockPhotoRecords } from '@/data/photos';

interface TreatmentContextType {
  treatment: TreatmentInfo | null;
  bindTreatment: (code: string) => Promise<boolean>;
  isBound: boolean;
  checkinRecords: CheckinRecord[];
  addCheckin: (record: Omit<CheckinRecord, 'id'>) => void;
  todayCheckin: CheckinRecord | null;
  photoRecords: PhotoRecord[];
  addPhoto: (photo: Omit<PhotoRecord, 'id'>) => void;
  riskConfirmed: boolean;
  setRiskConfirmed: (v: boolean) => void;
  nextSessionDays: number;
}

const TreatmentContext = createContext<TreatmentContextType | undefined>(undefined);

export const TreatmentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [treatment, setTreatment] = useState<TreatmentInfo | null>(mockTreatment);
  const [checkinRecords, setCheckinRecords] = useState<CheckinRecord[]>(mockCheckinRecords);
  const [photoRecords, setPhotoRecords] = useState<PhotoRecord[]>(mockPhotoRecords);
  const [riskConfirmed, setRiskConfirmed] = useState(false);

  const isBound = treatment !== null;

  const bindTreatment = useCallback(async (code: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    if (code && code.length >= 6) {
      setTreatment({
        ...mockTreatment,
        code
      });
      return true;
    }
    return false;
  }, []);

  const addCheckin = useCallback((record: Omit<CheckinRecord, 'id'>) => {
    const newRecord: CheckinRecord = {
      ...record,
      id: `chk_${Date.now()}`
    };
    setCheckinRecords(prev => [newRecord, ...prev]);
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const todayCheckin = useMemo(() => {
    return checkinRecords.find(r => r.date === today) || null;
  }, [checkinRecords, today]);

  const addPhoto = useCallback((photo: Omit<PhotoRecord, 'id'>) => {
    const newPhoto: PhotoRecord = {
      ...photo,
      id: `ph_${Date.now()}`
    };
    setPhotoRecords(prev => [newPhoto, ...prev]);
  }, []);

  const nextSessionDays = useMemo(() => {
    if (!treatment) return -1;
    const nextSession = treatment.sessions.find(s => s.status === 'upcoming');
    if (!nextSession) return -1;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const target = new Date(nextSession.date);
    return Math.ceil((target.getTime() - now.getTime()) / (24 * 60 * 60 * 1000));
  }, [treatment]);

  const value: TreatmentContextType = {
    treatment,
    bindTreatment,
    isBound,
    checkinRecords,
    addCheckin,
    todayCheckin,
    photoRecords,
    addPhoto,
    riskConfirmed,
    setRiskConfirmed,
    nextSessionDays
  };

  return (
    <TreatmentContext.Provider value={value}>
      {children}
    </TreatmentContext.Provider>
  );
};

export const useTreatment = () => {
  const ctx = useContext(TreatmentContext);
  if (!ctx) throw new Error('useTreatment must be used within TreatmentProvider');
  return ctx;
};

export const getSkinLevelLabel = (level: SkinLevel): string => {
  const labels: Record<SkinLevel, string> = {
    0: '无',
    1: '轻微',
    2: '明显',
    3: '严重'
  };
  return labels[level];
};

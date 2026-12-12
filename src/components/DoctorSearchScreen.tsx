import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { DatabaseSnapshot, Language } from '../types';
import { DAY_NAMES, formatDateReadable, localizeNumber, t } from '../i18n/translations';
import { getDayOfWeekFromIso, getTodayIsoDate, resolveDoctorAvailabilityForDate } from '../utils/scheduleEngine';
import { DoctorCard } from './DoctorCard';

interface DoctorSearchScreenProps {
  snapshot: DatabaseSnapshot;
  lang: Language;
  initialQuery?: string;
  initialDepartmentId?: string;
  initialAvailableToday?: boolean;
  onSelectDoctor: (doctorId: string) => void;
}

export const DoctorSearchScreen: React.FC<DoctorSearchScreenProps> = ({
  snapshot,
  lang,
  initialQuery = '',
  initialDepartmentId = 'ALL',
  initialAvailableToday = false,
  onSelectDoctor,
}) => {
  const today = getTodayIsoDate();
  const [nameQuery, setNameQuery] = useState(initialQuery);
  const [departmentId, setDepartmentId] = useState(initialDepartmentId || 'ALL');
  const [selectedDate, setSelectedDate] = useState(today);
  const [onlyAvailableOnDate, setOnlyAvailableOnDate] = useState(initialAvailableToday);

  // Secondary optional filters collapsed by default to keep search clean
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [specialistId, setSpecialistId] = useState('ALL');
  const [dayFilter, setDayFilter] = useState<string>('ALL');
  const [buildingId, setBuildingId] = useState('ALL');
  const [floorFilter, setFloorFilter] = useState('ALL');

  useEffect(() => {
    setNameQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (initialDepartmentId) setDepartmentId(initialDepartmentId);
  }, [initialDepartmentId]);

  const effectiveDate = selectedDate || today;
  const derivedDayOfWeek = getDayOfWeekFromIso(effectiveDate);
  const derivedDayObj = DAY_NAMES[derivedDayOfWeek];

  const populatedDepartments = useMemo(() => {
    const deptIds = new Set(snapshot.doctors.map((d) => d.departmentId));
    return snapshot.departments.filter((d) => deptIds.has(d.id));
  }, [snapshot.departments, snapshot.doctors]);

  const availableSpecialists = useMemo(() => {
    if (departmentId === 'ALL') return snapshot.specialists;
    return snapshot.specialists.filter((s) => s.departmentId === departmentId);
  }, [snapshot.specialists, departmentId]);

  const availableFloors = useMemo(() => {
    if (buildingId !== 'ALL') {
      const b = snapshot.buildings.find((item) => item.id === buildingId);
      return b?.floors || [];
    }
    const set = new Set<string>();
    snapshot.buildings.forEach((b) => b.floors.forEach((f) => set.add(f)));
    return Array.from(set);
  }, [snapshot.buildings, buildingId]);

  const results = useMemo(() => {
    const q = nameQuery.trim().toLowerCase();

    return snapshot.doctors
      .map((doc) => {
        const availability = resolveDoctorAvailabilityForDate(
          doc,
          effectiveDate,
          snapshot.weeklySchedules,
          snapshot.doctorLeaves,
          snapshot.scheduleOverrides
        );
        return { doc, availability };
      })
      .filter(({ doc, availability }) => {
        const dept = snapshot.departments.find((d) => d.id === doc.departmentId);
        const spec = snapshot.specialists.find((s) => s.id === doc.specialistId);

        if (q) {
          const haystack = [
            doc.nameBn,
            doc.nameEn,
            doc.doctorCode,
            doc.degrees,
            doc.workPlace || '',
            doc.freshVisitFee || '',
            doc.shiftLabel || '',
            doc.roomNumber || '',
            doc.liftLevel || '',
            doc.serialPhone,
            dept?.nameBn || '',
            dept?.nameEn || '',
            spec?.titleBn || '',
            spec?.titleEn || '',
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }

        if (departmentId !== 'ALL' && doc.departmentId !== departmentId) return false;
        if (specialistId !== 'ALL' && doc.specialistId !== specialistId) return false;
        if (buildingId !== 'ALL' && doc.buildingId !== buildingId) return false;
        if (floorFilter !== 'ALL' && doc.floor !== floorFilter) return false;

        if (dayFilter !== 'ALL') {
          const dayNum = Number(dayFilter);
          const hasDaySchedule = snapshot.weeklySchedules.some(
            (ws) => ws.doctorId === doc.id && ws.isActive && ws.dayOfWeek === dayNum
          );
          if (!hasDaySchedule) return false;
        }

        if (onlyAvailableOnDate) {
          if (!availability.isAvailable) return false;
        }

        return true;
      });
  }, [
    snapshot,
    nameQuery,
    departmentId,
    specialistId,
    buildingId,
    floorFilter,
    dayFilter,
    effectiveDate,
    onlyAvailableOnDate,
  ]);

  const resetAll = () => {
    setNameQuery('');
    setDepartmentId('ALL');
    setSpecialistId('ALL');
    setSelectedDate(today);
    setDayFilter('ALL');
    setBuildingId('ALL');
    setFloorFilter('ALL');
    setOnlyAvailableOnDate(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F294A] dark:text-white">
            {t(lang, 'searchTitle')}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t(lang, 'schedulePriorityDesc')}
          </p>
        </div>

        <button
          type="button"
          onClick={resetAll}
          className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t(lang, 'resetFilters')}</span>
        </button>
      </div>

      {/* Focused Search Panel: Doctor Name, Department, Date */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          {/* 1. Doctor Name */}
          <div className="md:col-span-5">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
              {t(lang, 'searchByName')}
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={nameQuery}
                onChange={(e) => setNameQuery(e.target.value)}
                placeholder={t(lang, 'quickSearchPlaceholder')}
                className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>

          {/* 2. Department */}
          <div className="md:col-span-4">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
              {t(lang, 'department')}
            </label>
            <select
              value={departmentId}
              onChange={(e) => {
                setDepartmentId(e.target.value);
                setSpecialistId('ALL');
              }}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
            >
              <option value="ALL">{t(lang, 'allDepartments')}</option>
              {populatedDepartments.map((d) => (
                <option key={d.id} value={d.id}>
                  {lang === 'bn' ? d.nameBn : d.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Date Picker + Auto Day Name */}
          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
              {t(lang, 'selectDate')}
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={effectiveDate}
                onChange={(e) => setSelectedDate(e.target.value || today)}
                className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <p className="mt-1 text-xs font-semibold text-teal-700 dark:text-teal-400">
              {t(lang, 'selectedDay')}: {lang === 'bn' ? `${derivedDayObj.bn} (${derivedDayObj.en})` : `${derivedDayObj.en} (${derivedDayObj.bn})`}
            </p>
          </div>
        </div>

        {/* Collapsible Secondary Filters */}
        {showMoreFilters && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                {t(lang, 'specialist')}
              </label>
              <select
                value={specialistId}
                onChange={(e) => setSpecialistId(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="ALL">{lang === 'bn' ? 'সকল বিশেষজ্ঞ' : 'All Specialists'}</option>
                {availableSpecialists.map((s) => (
                  <option key={s.id} value={s.id}>
                    {lang === 'bn' ? s.titleBn : s.titleEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                {t(lang, 'dayOfWeek')}
              </label>
              <select
                value={dayFilter}
                onChange={(e) => setDayFilter(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="ALL">{t(lang, 'allDays')}</option>
                {[6, 0, 1, 2, 3, 4, 5].map((dayIdx) => (
                  <option key={dayIdx} value={String(dayIdx)}>
                    {lang === 'bn' ? DAY_NAMES[dayIdx].bn : DAY_NAMES[dayIdx].en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                {t(lang, 'building')}
              </label>
              <select
                value={buildingId}
                onChange={(e) => {
                  setBuildingId(e.target.value);
                  setFloorFilter('ALL');
                }}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="ALL">{t(lang, 'allBuildings')}</option>
                {snapshot.buildings.map((b) => (
                  <option key={b.id} value={b.id}>
                    {lang === 'bn' ? b.nameBn : b.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                {t(lang, 'liftLevel')}
              </label>
              <select
                value={floorFilter}
                onChange={(e) => setFloorFilter(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="ALL">{t(lang, 'allFloors')}</option>
                {availableFloors.map((fl) => (
                  <option key={fl} value={fl}>
                    {fl}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Availability Quick Toggles + More Filters Button */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setSelectedDate(today);
              setOnlyAvailableOnDate(true);
            }}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              onlyAvailableOnDate && effectiveDate === today
                ? 'bg-[#0F294A] text-white dark:bg-teal-600'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {t(lang, 'onlyAvailableToday')}
          </button>

          <button
            type="button"
            onClick={() => setOnlyAvailableOnDate((prev) => !prev)}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              onlyAvailableOnDate
                ? 'bg-teal-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {t(lang, 'onlyAvailableOnDate')} ({formatDateReadable(effectiveDate, lang)})
          </button>

          <button
            type="button"
            onClick={() => setShowMoreFilters((v) => !v)}
            className="min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{showMoreFilters ? t(lang, 'hideFilters') : t(lang, 'moreFilters')}</span>
            {showMoreFilters ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          <span className="ml-auto text-xs font-mono-tabular font-semibold text-slate-600 dark:text-slate-400">
            {localizeNumber(results.length, lang)} {t(lang, 'resultsCount')}
          </span>
        </div>
      </section>

      {/* Search Results */}
      {results.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {t(lang, 'noResultsTitle')}
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t(lang, 'noResultsDesc')}
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-4 min-h-[44px] px-5 py-2 rounded-lg bg-[#0F294A] dark:bg-teal-600 text-white text-xs font-semibold"
          >
            {t(lang, 'resetFilters')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {results.map(({ doc, availability }) => (
            <DoctorCard
              key={doc.id}
              doctor={doc}
              department={snapshot.departments.find((d) => d.id === doc.departmentId)}
              specialist={snapshot.specialists.find((s) => s.id === doc.specialistId)}
              building={snapshot.buildings.find((b) => b.id === doc.buildingId)}
              availability={availability}
              weeklySchedules={snapshot.weeklySchedules}
              lang={lang}
              onSelect={onSelectDoctor}
            />
          ))}
        </div>
      )}
    </div>
  );
};

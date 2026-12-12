import React, { useMemo, useState } from 'react';
import {
  Ambulance,
  Building2,
  CheckCircle2,
  FlaskConical,
  Pencil,
  Phone,
  PhoneCall,
  Plus,
  Search,
  Stethoscope,
  Trash2,
  X,
} from 'lucide-react';
import {
  DatabaseSnapshot,
  HospitalExtensionInfo,
  HospitalFacilityInfo,
  HospitalTestPrice,
  Language,
  User,
} from '../types';
import { localizeNumber, t } from '../i18n/translations';
import { saveSnapshotWithLog } from '../db/offlineDb';
import { ConfirmDialog } from './ConfirmDialog';

interface InformationScreenProps {
  snapshot: DatabaseSnapshot;
  currentUser: User | null;
  lang: Language;
  onSnapshotChange: (next: DatabaseSnapshot) => void;
  onSelectDoctor: (doctorId: string) => void;
}

type InfoTab = 'CALL_HELP' | 'BUILDINGS' | 'PRICES';

const FEATURED_CONTACT_IDS = new Set(['sc-hotline', 'sc-hotline-short', 'sc-ambulance-milon']);
const OFFICE_CONTACT_IDS = new Set([
  'sc-hotline',
  'sc-hotline-short',
  'sc-ambulance-milon',
  'sc-mbbs-admission',
  'sc-nursing-1',
  'sc-nursing-2',
  'sc-colorectal-all',
  'sc-yusuf-vai',
]);

export const InformationScreen: React.FC<InformationScreenProps> = ({
  snapshot,
  currentUser,
  lang,
  onSnapshotChange,
  onSelectDoctor,
}) => {
  const isAdmin = currentUser?.role === 'ADMIN';
  const [activeTab, setActiveTab] = useState<InfoTab>('CALL_HELP');
  const [searchQuery, setSearchQuery] = useState('');
  const [contactFilter, setContactFilter] = useState<'ALL' | 'DOCTORS' | 'DESK'>('ALL');
  const [selectedBuildingFilter, setSelectedBuildingFilter] = useState<string>('ALL');

  const [toast, setToast] = useState('');
  const [confirmState, setConfirmState] = useState<{
    label: string;
    onConfirm: () => Promise<void>;
  } | null>(null);

  // Facility modal state
  const [facilityModalOpen, setFacilityModalOpen] = useState(false);
  const [editingFacilityId, setEditingFacilityId] = useState<string | null>(null);
  const [facForm, setFacForm] = useState({
    buildingId: snapshot.buildings[0]?.id || 'bld-1',
    floorLabelBn: '',
    floorLabelEn: '',
    roomNumber: '',
    titleBn: '',
    titleEn: '',
    detailsBn: '',
    detailsEn: '',
    phone: '',
    extension: '',
  });

  // Extension modal state
  const [extModalOpen, setExtModalOpen] = useState(false);
  const [editingExtId, setEditingExtId] = useState<string | null>(null);
  const [extForm, setExtForm] = useState({
    deskBn: '',
    deskEn: '',
    phone: '',
    extension: '',
    buildingId: snapshot.buildings[0]?.id || 'bld-1',
    floorLabel: '',
    roomNumber: '',
    notesBn: '',
    notesEn: '',
  });

  // Test price modal state
  const [priceModalOpen, setPriceModalOpen] = useState(false);
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [priceForm, setPriceForm] = useState({
    categoryBn: '',
    categoryEn: '',
    testNameBn: '',
    testNameEn: '',
    price: '',
    roomInfoBn: '',
    roomInfoEn: '',
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const facilities = snapshot.hospitalFacilities || [];
  const extensions = snapshot.hospitalExtensions || [];
  const testPrices = snapshot.hospitalTestPrices || [];

  const q = searchQuery.trim().toLowerCase();

  const buildingMap = useMemo(
    () => new Map(snapshot.buildings.map((b) => [b.id, b])),
    [snapshot.buildings]
  );

  const deptMap = useMemo(
    () => new Map(snapshot.departments.map((d) => [d.id, d])),
    [snapshot.departments]
  );

  const ambulanceContact = snapshot.serialContacts.find((c) => c.id === 'sc-ambulance-milon');
  const ambulancePhone = ambulanceContact?.phone || '01409967531';

  const filteredExtensions = useMemo(() => {
    if (!q) return extensions;
    return extensions.filter((ext) => {
      const bld = buildingMap.get(ext.buildingId);
      const hay = [
        ext.deskBn,
        ext.deskEn,
        ext.phone,
        ext.extension,
        ext.floorLabel,
        ext.roomNumber,
        ext.notesBn,
        ext.notesEn,
        bld?.nameBn || '',
        bld?.nameEn || '',
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [extensions, q, buildingMap]);

  const filteredSerialContacts = useMemo(() => {
    return snapshot.serialContacts.filter((sc) => {
      if (!q && contactFilter === 'ALL' && FEATURED_CONTACT_IDS.has(sc.id)) {
        return false;
      }
      if (contactFilter === 'DOCTORS' && OFFICE_CONTACT_IDS.has(sc.id)) {
        return false;
      }
      if (contactFilter === 'DESK' && !OFFICE_CONTACT_IDS.has(sc.id)) {
        return false;
      }
      if (!q) return true;
      const dept = deptMap.get(sc.departmentId);
      const hay = [
        sc.labelBn,
        sc.labelEn,
        sc.phone,
        sc.notesBn,
        sc.notesEn,
        dept?.nameBn || '',
        dept?.nameEn || '',
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [snapshot.serialContacts, contactFilter, q, deptMap]);

  const filteredFacilities = useMemo(() => {
    return facilities.filter((f) => {
      if (selectedBuildingFilter !== 'ALL' && f.buildingId !== selectedBuildingFilter) {
        return false;
      }
      if (!q) return true;
      const bld = buildingMap.get(f.buildingId);
      const hay = [
        f.titleBn,
        f.titleEn,
        f.floorLabelBn,
        f.floorLabelEn,
        f.roomNumber,
        f.detailsBn,
        f.detailsEn,
        f.phone || '',
        f.extension || '',
        bld?.nameBn || '',
        bld?.nameEn || '',
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [facilities, selectedBuildingFilter, q, buildingMap]);

  const liveRoomDirectory = useMemo(() => {
    const filteredBuildings =
      selectedBuildingFilter === 'ALL'
        ? snapshot.buildings
        : snapshot.buildings.filter((b) => b.id === selectedBuildingFilter);

    return filteredBuildings
      .map((bld) => {
        const docsInBld = snapshot.doctors.filter((doc) => {
          if (!doc.isActive || doc.buildingId !== bld.id) return false;
          if (!q) return true;
          const dept = deptMap.get(doc.departmentId);
          const hay = [
            doc.nameBn,
            doc.nameEn,
            doc.roomNumber,
            doc.floor,
            doc.liftLevel || '',
            doc.serialPhone,
            dept?.nameBn || '',
            dept?.nameEn || '',
            bld.nameBn,
            bld.nameEn,
          ]
            .join(' ')
            .toLowerCase();
          return hay.includes(q);
        });

        const roomGroups = new Map<
          string,
          {
            key: string;
            level: string;
            roomNumber: string;
            doctors: typeof docsInBld;
          }
        >();

        docsInBld.forEach((doc) => {
          const level = doc.liftLevel || doc.floor || '—';
          const room = doc.roomNumber || '—';
          const key = `${level}__${room}`;
          const existing = roomGroups.get(key);
          if (existing) {
            existing.doctors.push(doc);
          } else {
            roomGroups.set(key, {
              key,
              level,
              roomNumber: room,
              doctors: [doc],
            });
          }
        });

        const rooms = Array.from(roomGroups.values()).sort((a, b) =>
          a.roomNumber.localeCompare(b.roomNumber, undefined, { numeric: true })
        );

        return {
          building: bld,
          rooms,
        };
      })
      .filter((entry) => entry.rooms.length > 0);
  }, [snapshot.buildings, snapshot.doctors, selectedBuildingFilter, q, deptMap]);

  const filteredTestPrices = useMemo(() => {
    if (!q) return testPrices;
    return testPrices.filter((tp) => {
      const hay = [
        tp.categoryBn,
        tp.categoryEn,
        tp.testNameBn,
        tp.testNameEn,
        tp.price,
        tp.roomInfoBn,
        tp.roomInfoEn,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [testPrices, q]);

  const filteredDoctorFees = useMemo(() => {
    return snapshot.doctors.filter((doc) => {
      if (!doc.isActive) return false;
      if (!q) return true;
      const dept = deptMap.get(doc.departmentId);
      const bld = buildingMap.get(doc.buildingId);
      const hay = [
        doc.nameBn,
        doc.nameEn,
        doc.freshVisitFee || '',
        doc.roomNumber,
        dept?.nameBn || '',
        dept?.nameEn || '',
        bld?.nameBn || '',
        bld?.nameEn || '',
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [snapshot.doctors, q, deptMap, buildingMap]);

  // --- Admin CRUD Handlers ---
  const openAddFacility = () => {
    setEditingFacilityId(null);
    setFacForm({
      buildingId: snapshot.buildings[0]?.id || 'bld-1',
      floorLabelBn: '',
      floorLabelEn: '',
      roomNumber: '',
      titleBn: '',
      titleEn: '',
      detailsBn: '',
      detailsEn: '',
      phone: '',
      extension: '',
    });
    setFacilityModalOpen(true);
  };

  const openEditFacility = (f: HospitalFacilityInfo) => {
    setEditingFacilityId(f.id);
    setFacForm({
      buildingId: f.buildingId,
      floorLabelBn: f.floorLabelBn,
      floorLabelEn: f.floorLabelEn,
      roomNumber: f.roomNumber,
      titleBn: f.titleBn,
      titleEn: f.titleEn,
      detailsBn: f.detailsBn,
      detailsEn: f.detailsEn,
      phone: f.phone || '',
      extension: f.extension || '',
    });
    setFacilityModalOpen(true);
  };

  const handleSaveFacility = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !isAdmin) return;
    const item: HospitalFacilityInfo = {
      id: editingFacilityId || `fac-${Date.now()}`,
      buildingId: facForm.buildingId,
      floorLabelBn: facForm.floorLabelBn.trim() || facForm.floorLabelEn.trim() || '—',
      floorLabelEn: facForm.floorLabelEn.trim() || facForm.floorLabelBn.trim() || '—',
      roomNumber: facForm.roomNumber.trim() || '—',
      titleBn: facForm.titleBn.trim() || facForm.titleEn.trim(),
      titleEn: facForm.titleEn.trim() || facForm.titleBn.trim(),
      detailsBn: facForm.detailsBn.trim() || facForm.detailsEn.trim(),
      detailsEn: facForm.detailsEn.trim() || facForm.detailsBn.trim(),
      phone: facForm.phone.trim(),
      extension: facForm.extension.trim(),
    };
    const nextList = editingFacilityId
      ? facilities.map((f) => (f.id === editingFacilityId ? item : f))
      : [item, ...facilities];

    const next = await saveSnapshotWithLog(
      currentUser,
      { ...snapshot, hospitalFacilities: nextList },
      editingFacilityId ? 'UPDATE' : 'CREATE',
      'HOSPITAL_FACILITY',
      item.id,
      `ভবন/ফ্লোর তথ্য আপডেট: ${item.titleBn}`,
      `Updated facility info: ${item.titleEn}`
    );
    onSnapshotChange(next);
    setFacilityModalOpen(false);
    showToast(lang === 'bn' ? 'ভবনের তথ্য সংরক্ষিত হয়েছে' : 'Facility info saved');
  };

  const requestDeleteFacility = (item: HospitalFacilityInfo) => {
    if (!currentUser || !isAdmin) return;
    setConfirmState({
      label: lang === 'bn' ? item.titleBn : item.titleEn,
      onConfirm: async () => {
        const nextList = facilities.filter((f) => f.id !== item.id);
        const next = await saveSnapshotWithLog(
          currentUser,
          { ...snapshot, hospitalFacilities: nextList },
          'DELETE',
          'HOSPITAL_FACILITY',
          item.id,
          `ভবন তথ্য মুছে ফেলা হয়েছে: ${item.titleBn}`,
          `Deleted facility info: ${item.titleEn}`
        );
        onSnapshotChange(next);
        showToast(lang === 'bn' ? 'তথ্য মুছে ফেলা হয়েছে' : 'Facility deleted');
      },
    });
  };

  const openAddExtension = () => {
    setEditingExtId(null);
    setExtForm({
      deskBn: '',
      deskEn: '',
      phone: '',
      extension: '',
      buildingId: snapshot.buildings[0]?.id || 'bld-1',
      floorLabel: '',
      roomNumber: '',
      notesBn: '',
      notesEn: '',
    });
    setExtModalOpen(true);
  };

  const openEditExtension = (ext: HospitalExtensionInfo) => {
    setEditingExtId(ext.id);
    setExtForm({
      deskBn: ext.deskBn,
      deskEn: ext.deskEn,
      phone: ext.phone,
      extension: ext.extension,
      buildingId: ext.buildingId,
      floorLabel: ext.floorLabel,
      roomNumber: ext.roomNumber,
      notesBn: ext.notesBn,
      notesEn: ext.notesEn,
    });
    setExtModalOpen(true);
  };

  const handleSaveExtension = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !isAdmin) return;
    const item: HospitalExtensionInfo = {
      id: editingExtId || `ext-${Date.now()}`,
      deskBn: extForm.deskBn.trim() || extForm.deskEn.trim(),
      deskEn: extForm.deskEn.trim() || extForm.deskBn.trim(),
      phone: extForm.phone.trim(),
      extension: extForm.extension.trim() || '—',
      buildingId: extForm.buildingId,
      floorLabel: extForm.floorLabel.trim() || '—',
      roomNumber: extForm.roomNumber.trim() || '—',
      notesBn: extForm.notesBn.trim() || extForm.notesEn.trim(),
      notesEn: extForm.notesEn.trim() || extForm.notesBn.trim(),
    };
    const nextList = editingExtId
      ? extensions.map((x) => (x.id === editingExtId ? item : x))
      : [item, ...extensions];

    const next = await saveSnapshotWithLog(
      currentUser,
      { ...snapshot, hospitalExtensions: nextList },
      editingExtId ? 'UPDATE' : 'CREATE',
      'HOSPITAL_EXTENSION',
      item.id,
      `তথ্য/এক্সটেনশন নম্বর আপডেট: ${item.deskBn}`,
      `Updated desk extension: ${item.deskEn}`
    );
    onSnapshotChange(next);
    setExtModalOpen(false);
    showToast(lang === 'bn' ? 'নম্বর ও এক্সটেনশন সংরক্ষিত হয়েছে' : 'Extension saved');
  };

  const requestDeleteExtension = (item: HospitalExtensionInfo) => {
    if (!currentUser || !isAdmin) return;
    setConfirmState({
      label: `${lang === 'bn' ? item.deskBn : item.deskEn} (${item.phone})`,
      onConfirm: async () => {
        const nextList = extensions.filter((x) => x.id !== item.id);
        const next = await saveSnapshotWithLog(
          currentUser,
          { ...snapshot, hospitalExtensions: nextList },
          'DELETE',
          'HOSPITAL_EXTENSION',
          item.id,
          `এক্সটেনশন নম্বর মুছে ফেলা হয়েছে: ${item.deskBn}`,
          `Deleted extension info: ${item.deskEn}`
        );
        onSnapshotChange(next);
        showToast(lang === 'bn' ? 'নম্বর মুছে ফেলা হয়েছে' : 'Extension deleted');
      },
    });
  };

  const openAddPrice = () => {
    setEditingPriceId(null);
    setPriceForm({
      categoryBn: '',
      categoryEn: '',
      testNameBn: '',
      testNameEn: '',
      price: '',
      roomInfoBn: '',
      roomInfoEn: '',
    });
    setPriceModalOpen(true);
  };

  const openEditPrice = (tp: HospitalTestPrice) => {
    setEditingPriceId(tp.id);
    setPriceForm({
      categoryBn: tp.categoryBn,
      categoryEn: tp.categoryEn,
      testNameBn: tp.testNameBn,
      testNameEn: tp.testNameEn,
      price: tp.price,
      roomInfoBn: tp.roomInfoBn,
      roomInfoEn: tp.roomInfoEn,
    });
    setPriceModalOpen(true);
  };

  const handleSavePrice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !isAdmin) return;
    const item: HospitalTestPrice = {
      id: editingPriceId || `tp-${Date.now()}`,
      categoryBn: priceForm.categoryBn.trim() || priceForm.categoryEn.trim() || 'ডায়াগনস্টিক',
      categoryEn: priceForm.categoryEn.trim() || priceForm.categoryBn.trim() || 'Diagnostic',
      testNameBn: priceForm.testNameBn.trim() || priceForm.testNameEn.trim(),
      testNameEn: priceForm.testNameEn.trim() || priceForm.testNameBn.trim(),
      price: priceForm.price.trim() || '—',
      roomInfoBn: priceForm.roomInfoBn.trim() || priceForm.roomInfoEn.trim(),
      roomInfoEn: priceForm.roomInfoEn.trim() || priceForm.roomInfoBn.trim(),
    };
    const nextList = editingPriceId
      ? testPrices.map((p) => (p.id === editingPriceId ? item : p))
      : [item, ...testPrices];

    const next = await saveSnapshotWithLog(
      currentUser,
      { ...snapshot, hospitalTestPrices: nextList },
      editingPriceId ? 'UPDATE' : 'CREATE',
      'HOSPITAL_TEST_PRICE',
      item.id,
      `টেস্টের মূল্য আপডেট: ${item.testNameBn}`,
      `Updated test price: ${item.testNameEn}`
    );
    onSnapshotChange(next);
    setPriceModalOpen(false);
    showToast(lang === 'bn' ? 'টেস্টের মূল্য সংরক্ষিত হয়েছে' : 'Test price saved');
  };

  const requestDeletePrice = (item: HospitalTestPrice) => {
    if (!currentUser || !isAdmin) return;
    setConfirmState({
      label: lang === 'bn' ? item.testNameBn : item.testNameEn,
      onConfirm: async () => {
        const nextList = testPrices.filter((p) => p.id !== item.id);
        const next = await saveSnapshotWithLog(
          currentUser,
          { ...snapshot, hospitalTestPrices: nextList },
          'DELETE',
          'HOSPITAL_TEST_PRICE',
          item.id,
          `টেস্ট তালিকা থেকে মুছে ফেলা হয়েছে: ${item.testNameBn}`,
          `Deleted test price: ${item.testNameEn}`
        );
        onSnapshotChange(next);
        showToast(lang === 'bn' ? 'টেস্ট মুছে ফেলা হয়েছে' : 'Test price deleted');
      },
    });
  };

  const callHelpMatchCount = filteredExtensions.length + filteredSerialContacts.length;
  const buildingMatchCount =
    filteredFacilities.length +
    liveRoomDirectory.reduce((sum, entry) => sum + entry.rooms.length, 0);
  const priceMatchCount = filteredTestPrices.length + filteredDoctorFees.length;

  return (
    <div className="space-y-6">
      {toast && (
        <div className="px-4 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirmState)}
        lang={lang}
        itemLabel={confirmState?.label}
        onCancel={() => setConfirmState(null)}
        onConfirm={async () => {
          if (!confirmState) return;
          const fn = confirmState.onConfirm;
          setConfirmState(null);
          await fn();
        }}
      />

      {/* Unified Header + Quick Search + Section Tabs */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F294A] dark:text-white">
              {t(lang, 'infoTitle')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              {t(lang, 'infoSubtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="tel:09610910651"
              className="min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap transition-colors"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span className="font-mono-tabular">10651 · 09610910651</span>
            </a>
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === 'bn'
                ? 'সিরিয়াল নম্বর, অ্যাম্বুলেন্স, এক্সটেনশন, ভবন, রুম নম্বর বা টেস্ট খুঁজুন...'
                : 'Search serial desk, ambulance, extension, building, room, or test...'
            }
            className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={t(lang, 'resetFilters')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('CALL_HELP')}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeTab === 'CALL_HELP'
                ? 'bg-[#0F294A] dark:bg-teal-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>
              {t(lang, 'tabInfoExtensions')}
              {q ? ` (${localizeNumber(callHelpMatchCount, lang)})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('BUILDINGS')}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeTab === 'BUILDINGS'
                ? 'bg-[#0F294A] dark:bg-teal-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Building2 className="w-4 h-4 shrink-0" />
            <span>
              {t(lang, 'tabBuildingsFloors')}
              {q ? ` (${localizeNumber(buildingMatchCount, lang)})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('PRICES')}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeTab === 'PRICES'
                ? 'bg-[#0F294A] dark:bg-teal-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <FlaskConical className="w-4 h-4 shrink-0" />
            <span>
              {t(lang, 'tabTestPrices')}
              {q ? ` (${localizeNumber(priceMatchCount, lang)})` : ''}
            </span>
          </button>
        </div>
      </section>

      {/* TAB 1: Unified Call, Serial Desk, Ambulance, Info Desk & Extensions */}
      {activeTab === 'CALL_HELP' && (
        <div className="space-y-6">
          {/* Featured Hotline + 24/7 Ambulance */}
          {!q && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <section className="lg:col-span-7 bg-[#0F294A] dark:bg-slate-900 border border-[#0F294A] dark:border-slate-800 text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-teal-300">
                    {t(lang, 'hospitalName')}
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                    {lang === 'bn'
                      ? 'কেন্দ্রীয় সিরিয়াল ও হেল্প ডেস্ক: ০৯৬১০৯১০৬৫১ · ১০৬৫১'
                      : 'Central Serial & Help Desk: 09610910651 · 10651'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {lang === 'bn'
                      ? 'আলাদা নম্বর না থাকা সকল ডাক্তারের সিরিয়াল, রুম তথ্য ও হাসপাতাল সহায়তার জন্য কল করুন।'
                      : 'Call for doctor serials, room guidance, and general hospital support.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="tel:09610910651"
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-[#0F294A] font-bold text-sm inline-flex items-center gap-2 transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    <span className="font-mono-tabular">09610910651</span>
                  </a>
                  <a
                    href="tel:10651"
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm inline-flex items-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span className="font-mono-tabular">10651</span>
                  </a>
                </div>
              </section>

              <section className="lg:col-span-5 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-red-700 dark:text-red-300">
                    <Ambulance className="w-4 h-4 shrink-0" />
                    <span>{lang === 'bn' ? '২৪ ঘণ্টা জরুরি অ্যাম্বুলেন্স' : '24/7 Emergency Ambulance'}</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-red-950 dark:text-white">
                    {lang === 'bn' ? 'মিলন ড্রাইভার (অ্যাম্বুলেন্স)' : 'Milon Driver (Ambulance)'}
                  </h2>
                  <p className="text-xs sm:text-sm text-red-900/80 dark:text-red-200/85">
                    {lang === 'bn'
                      ? 'জরুরি রোগী পরিবহন ও অ্যাম্বুলেন্স সার্ভিসের জন্য সরাসরি কল করুন।'
                      : 'Direct dispatch contact for emergency ambulance transport.'}
                  </p>
                </div>

                <a
                  href={`tel:${ambulancePhone}`}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 dark:bg-red-600 dark:hover:bg-red-500 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Ambulance className="w-4 h-4 shrink-0" />
                  <span className="font-mono-tabular">{ambulancePhone}</span>
                </a>
              </section>
            </div>
          )}

          {/* Information Desk & Extension Numbers */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F294A] dark:text-white">
                {lang === 'bn'
                  ? 'তথ্য ডেস্ক, এক্সটেনশন ও হেল্প নম্বর'
                  : 'Information Desk & Extension Numbers'}
              </h2>
              {isAdmin && (
                <button
                  type="button"
                  onClick={openAddExtension}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#0F294A] hover:bg-[#173966] dark:bg-teal-600 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'নম্বর/এক্সটেনশন যোগ' : 'Add Extension'}</span>
                </button>
              )}
            </div>

            {filteredExtensions.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-sm text-slate-500 dark:text-slate-400">
                {t(lang, 'noResultsTitle')}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {filteredExtensions.map((ext) => {
                  const bld = buildingMap.get(ext.buildingId);
                  return (
                    <article
                      key={ext.id}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm sm:text-base font-bold text-[#0F294A] dark:text-white">
                              {lang === 'bn' ? ext.deskBn : ext.deskEn}
                            </h3>
                            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {(lang === 'bn' ? bld?.nameBn : bld?.nameEn) || ext.buildingId} ·{' '}
                              {ext.floorLabel} · {t(lang, 'room')}:{' '}
                              <span className="font-mono-tabular">{ext.roomNumber}</span>
                            </div>
                          </div>

                          {isAdmin && (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => openEditExtension(ext)}
                                aria-label={t(lang, 'edit')}
                                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => requestDeleteExtension(ext)}
                                aria-label={t(lang, 'delete')}
                                className="p-1.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>

                        {(ext.notesBn || ext.notesEn) && (
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">
                            {lang === 'bn' ? ext.notesBn : ext.notesEn}
                          </p>
                        )}
                      </div>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                        <div className="text-xs text-slate-600 dark:text-slate-300">
                          <span className="text-slate-500 dark:text-slate-400">
                            {t(lang, 'extensionNumber')}:{' '}
                          </span>
                          <span className="font-mono-tabular font-bold text-[#0F294A] dark:text-teal-400">
                            {ext.extension || '—'}
                          </span>
                        </div>

                        <a
                          href={`tel:${ext.phone.replace(/[^+\d]/g, '')}`}
                          className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold inline-flex items-center gap-1.5 font-mono-tabular shrink-0"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          <span>{ext.phone}</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Dedicated Doctor & Department Serial Numbers */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-base sm:text-lg font-bold text-[#0F294A] dark:text-white">
                {t(lang, 'serialDeskTitle')}
              </h2>

              <div className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl self-start sm:self-auto">
                {(
                  [
                    { id: 'ALL', bn: 'সব নম্বর', en: 'All' },
                    { id: 'DOCTORS', bn: 'ডাক্তার সিরিয়াল', en: 'Doctors' },
                    { id: 'DESK', bn: 'অফিস ও অ্যাম্বুলেন্স', en: 'Offices & Ambulance' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setContactFilter(tab.id)}
                    className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      contactFilter === tab.id
                        ? 'bg-white dark:bg-slate-900 text-[#0F294A] dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lang === 'bn' ? tab.bn : tab.en}
                  </button>
                ))}
              </div>
            </div>

            {filteredSerialContacts.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-sm text-slate-500 dark:text-slate-400">
                {t(lang, 'noResultsTitle')}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {filteredSerialContacts.map((sc) => {
                  const dept = deptMap.get(sc.departmentId);
                  const isAmbulance = sc.id === 'sc-ambulance-milon';
                  return (
                    <div
                      key={sc.id}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5"
                    >
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {isAmbulance
                            ? lang === 'bn'
                              ? 'জরুরি অ্যাম্বুলেন্স'
                              : 'Emergency Ambulance'
                            : dept
                            ? lang === 'bn'
                              ? dept.nameBn
                              : dept.nameEn
                            : t(lang, 'hospitalName')}
                        </div>
                        <h3 className="mt-1 text-sm sm:text-base font-bold text-[#0F294A] dark:text-white leading-snug">
                          {lang === 'bn' ? sc.labelBn : sc.labelEn}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                          {lang === 'bn' ? sc.notesBn : sc.notesEn}
                        </p>
                      </div>

                      <a
                        href={`tel:${sc.phone.replace(/[^+\d]/g, '')}`}
                        className={`min-h-[42px] px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors ${
                          isAmbulance
                            ? 'bg-red-700 hover:bg-red-800 text-white'
                            : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-[#0F294A] dark:text-teal-300'
                        }`}
                      >
                        {isAmbulance ? <Ambulance className="w-4 h-4 shrink-0" /> : <Phone className="w-4 h-4 shrink-0" />}
                        <span className="font-mono-tabular font-bold">{sc.phone}</span>
                      </a>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Buildings, Floors & Rooms */}
      {activeTab === 'BUILDINGS' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setSelectedBuildingFilter('ALL')}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                  selectedBuildingFilter === 'ALL'
                    ? 'bg-[#0F294A] dark:bg-teal-600 text-white border-[#0F294A] dark:border-teal-600'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                }`}
              >
                {t(lang, 'allBuildings')}
              </button>
              {snapshot.buildings.map((bld) => (
                <button
                  key={bld.id}
                  type="button"
                  onClick={() => setSelectedBuildingFilter(bld.id)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                    selectedBuildingFilter === bld.id
                      ? 'bg-[#0F294A] dark:bg-teal-600 text-white border-[#0F294A] dark:border-teal-600'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {lang === 'bn' ? bld.nameBn : bld.nameEn}
                </button>
              ))}
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={openAddFacility}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173966] dark:bg-teal-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>{lang === 'bn' ? 'ভবন/রুম তথ্য যোগ' : 'Add Floor / Room Info'}</span>
              </button>
            )}
          </div>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFacilities.map((fac) => {
              const bld = buildingMap.get(fac.buildingId);
              return (
                <article
                  key={fac.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                          {(lang === 'bn' ? bld?.nameBn : bld?.nameEn) || fac.buildingId} ·{' '}
                          {lang === 'bn' ? fac.floorLabelBn : fac.floorLabelEn}
                        </div>
                        <h2 className="text-base font-bold text-[#0F294A] dark:text-white mt-0.5">
                          {lang === 'bn' ? fac.titleBn : fac.titleEn}
                        </h2>
                      </div>
                      {isAdmin && (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditFacility(fac)}
                            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => requestDeleteFacility(fac)}
                            className="p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {lang === 'bn' ? fac.detailsBn : fac.detailsEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="text-slate-700 dark:text-slate-300">
                      <span className="text-slate-500 dark:text-slate-400">{t(lang, 'room')}: </span>
                      <span className="font-mono-tabular font-bold">{fac.roomNumber}</span>
                      {fac.extension && (
                        <>
                          <span className="mx-1.5 text-slate-400">·</span>
                          <span className="text-slate-500 dark:text-slate-400">
                            {t(lang, 'extensionNumber')}:{' '}
                          </span>
                          <span className="font-mono-tabular font-semibold">{fac.extension}</span>
                        </>
                      )}
                    </div>

                    {fac.phone && (
                      <a
                        href={`tel:${fac.phone.replace(/[^+\d]/g, '')}`}
                        className="inline-flex items-center gap-1.5 font-mono-tabular font-bold text-teal-700 dark:text-teal-400 hover:underline"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>{fac.phone}</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </section>

          {/* Live Room-by-Room Doctor Chamber Map */}
          <section className="space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-[#0F294A] dark:text-white flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-teal-700 dark:text-teal-400" />
              <span>
                {lang === 'bn'
                  ? 'ভবন ও রুম নম্বর অনুযায়ী ডাক্তার চেম্বার নির্দেশিকা'
                  : 'Room-by-Room Doctor Chamber Directory'}
              </span>
            </h2>

            {liveRoomDirectory.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-sm text-slate-500 dark:text-slate-400">
                {t(lang, 'noResultsTitle')}
              </div>
            ) : (
              <div className="space-y-4">
                {liveRoomDirectory.map(({ building, rooms }) => (
                  <div
                    key={building.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden"
                  >
                    <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#0F294A] dark:text-white">
                        {lang === 'bn' ? building.nameBn : building.nameEn}
                      </h3>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {localizeNumber(rooms.length, lang)} {lang === 'bn' ? 'টি রুম' : 'Rooms'}
                      </span>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {rooms.map((rm) => (
                        <div
                          key={rm.key}
                          className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5"
                        >
                          <div className="sm:w-44 shrink-0">
                            <div className="text-sm font-bold text-[#0F294A] dark:text-teal-400 font-mono-tabular">
                              {t(lang, 'room')}: {rm.roomNumber}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              {rm.level}
                            </div>
                          </div>

                          <div className="flex-1 flex flex-wrap gap-2">
                            {rm.doctors.map((doc) => {
                              const dept = deptMap.get(doc.departmentId);
                              return (
                                <button
                                  key={doc.id}
                                  type="button"
                                  onClick={() => onSelectDoctor(doc.id)}
                                  className="text-left px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:border-teal-500 dark:hover:border-teal-400 transition-colors"
                                >
                                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                                    {lang === 'bn' ? doc.nameBn : doc.nameEn}
                                  </div>
                                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                    {lang === 'bn' ? dept?.nameBn : dept?.nameEn}
                                    {doc.shiftLabel ? ` · ${doc.shiftLabel}` : ''}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: Diagnostic Test Prices & OPD Consultation Fees */}
      {activeTab === 'PRICES' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#0F294A] dark:text-white">
                {lang === 'bn' ? 'ডায়াগনস্টিক টেস্ট ও পরীক্ষার মূল্য তালিকা' : 'Diagnostic & Test Price List'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {lang === 'bn'
                  ? 'হালনাগাদ টেস্ট ফি জানতে হটলাইন (10651) নম্বরে কল করুন অথবা অ্যাডমিন প্যানেল থেকে আপডেট করুন।'
                  : 'Call Hotline (10651) for confirmed tariff updates or edit directly as Admin.'}
              </p>
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={openAddPrice}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-[#173966] dark:bg-teal-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>{lang === 'bn' ? 'টেস্ট মূল্য যোগ' : 'Add Test Price'}</span>
              </button>
            )}
          </div>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                    <th className="py-3 px-4 font-semibold">
                      {lang === 'bn' ? 'বিভাগ / ক্যাটাগরি' : 'Category'}
                    </th>
                    <th className="py-3 px-4 font-semibold">
                      {lang === 'bn' ? 'টেস্ট / পরীক্ষার নাম' : 'Test Name'}
                    </th>
                    <th className="py-3 px-4 font-semibold">
                      {lang === 'bn' ? 'লোকেশন / ইউনিট' : 'Location / Unit'}
                    </th>
                    <th className="py-3 px-4 font-semibold">{t(lang, 'testPrice')}</th>
                    {isAdmin && <th className="py-3 px-4 font-semibold text-right">{t(lang, 'edit')}</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredTestPrices.map((tp) => (
                    <tr key={tp.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400">
                        {lang === 'bn' ? tp.categoryBn : tp.categoryEn}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                        {lang === 'bn' ? tp.testNameBn : tp.testNameEn}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300">
                        {lang === 'bn' ? tp.roomInfoBn : tp.roomInfoEn}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular font-bold text-[#0F294A] dark:text-teal-400 whitespace-nowrap">
                        {tp.price}
                      </td>
                      {isAdmin && (
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openEditPrice(tp)}
                            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 mr-1"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => requestDeletePrice(tp)}
                            className="p-1.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm sm:text-base font-bold text-[#0F294A] dark:text-white">
                {lang === 'bn'
                  ? 'ডাক্তার কনসালটেশন / চেম্বার ভিজিট ফি তালিকা'
                  : 'Doctor OPD Consultation Fee Directory'}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50/70 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                    <th className="py-3 px-4 font-semibold">
                      {lang === 'bn' ? 'ডাক্তারের নাম' : 'Doctor'}
                    </th>
                    <th className="py-3 px-4 font-semibold">{t(lang, 'department')}</th>
                    <th className="py-3 px-4 font-semibold">{t(lang, 'chamberLocation')}</th>
                    <th className="py-3 px-4 font-semibold">{t(lang, 'freshVisit')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredDoctorFees.map((doc) => {
                    const dept = deptMap.get(doc.departmentId);
                    const bld = buildingMap.get(doc.buildingId);
                    return (
                      <tr key={doc.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => onSelectDoctor(doc.id)}
                            className="text-left font-bold text-[#0F294A] dark:text-teal-400 hover:underline"
                          >
                            {lang === 'bn' ? doc.nameBn : doc.nameEn}
                          </button>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300">
                          {lang === 'bn' ? dept?.nameBn : dept?.nameEn}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300">
                          {(lang === 'bn' ? bld?.nameBn : bld?.nameEn) || ''} · {t(lang, 'room')}{' '}
                          <span className="font-mono-tabular font-semibold">{doc.roomNumber}</span>
                        </td>
                        <td className="py-3 px-4 font-mono-tabular font-bold text-slate-900 dark:text-white whitespace-nowrap">
                          {doc.freshVisitFee || '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* Facility Add/Edit Modal */}
      {facilityModalOpen && isAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 my-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0F294A] dark:text-white">
                {editingFacilityId
                  ? lang === 'bn'
                    ? 'ভবন ও ফ্লোর তথ্য সম্পাদনা'
                    : 'Edit Building / Floor Info'
                  : lang === 'bn'
                  ? 'নতুন ভবন ও ফ্লোর তথ্য যোগ'
                  : 'Add Building / Floor Info'}
              </h3>
              <button
                type="button"
                onClick={() => setFacilityModalOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveFacility} className="space-y-3 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">{t(lang, 'building')}</label>
                  <select
                    value={facForm.buildingId}
                    onChange={(e) => setFacForm({ ...facForm, buildingId: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  >
                    {snapshot.buildings.map((b) => (
                      <option key={b.id} value={b.id}>
                        {lang === 'bn' ? b.nameBn : b.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{t(lang, 'room')}</label>
                  <input
                    type="text"
                    value={facForm.roomNumber}
                    onChange={(e) => setFacForm({ ...facForm, roomNumber: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">ফ্লোর / লিফট (বাংলা)</label>
                  <input
                    type="text"
                    value={facForm.floorLabelBn}
                    onChange={(e) => setFacForm({ ...facForm, floorLabelBn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Floor / Lift (English)</label>
                  <input
                    type="text"
                    value={facForm.floorLabelEn}
                    onChange={(e) => setFacForm({ ...facForm, floorLabelEn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">শিরোনাম (বাংলা)</label>
                  <input
                    type="text"
                    value={facForm.titleBn}
                    onChange={(e) => setFacForm({ ...facForm, titleBn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Title (English)</label>
                  <input
                    type="text"
                    value={facForm.titleEn}
                    onChange={(e) => setFacForm({ ...facForm, titleEn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  {lang === 'bn' ? 'বিস্তারিত সেবা ও বিভাগ (বাংলা)' : 'Details (Bangla)'}
                </label>
                <textarea
                  rows={2}
                  value={facForm.detailsBn}
                  onChange={(e) => setFacForm({ ...facForm, detailsBn: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">{t(lang, 'serialPhone')}</label>
                  <input
                    type="text"
                    value={facForm.phone}
                    onChange={(e) => setFacForm({ ...facForm, phone: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{t(lang, 'extensionNumber')}</label>
                  <input
                    type="text"
                    value={facForm.extension}
                    onChange={(e) => setFacForm({ ...facForm, extension: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setFacilityModalOpen(false)}
                  className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                >
                  {t(lang, 'cancel')}
                </button>
                <button
                  type="submit"
                  className="min-h-[42px] px-5 py-2 rounded-xl bg-[#0F294A] dark:bg-teal-600 text-white text-xs font-semibold"
                >
                  {t(lang, 'save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Extension Add/Edit Modal */}
      {extModalOpen && isAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 my-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0F294A] dark:text-white">
                {editingExtId
                  ? lang === 'bn'
                    ? 'তথ্য ডেস্ক ও এক্সটেনশন সম্পাদনা'
                    : 'Edit Extension Info'
                  : lang === 'bn'
                  ? 'নতুন ডেস্ক / এক্সটেনশন যোগ'
                  : 'Add Extension Info'}
              </h3>
              <button
                type="button"
                onClick={() => setExtModalOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveExtension} className="space-y-3 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">ডেস্কের নাম (বাংলা)</label>
                  <input
                    type="text"
                    value={extForm.deskBn}
                    onChange={(e) => setExtForm({ ...extForm, deskBn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Desk Name (English)</label>
                  <input
                    type="text"
                    value={extForm.deskEn}
                    onChange={(e) => setExtForm({ ...extForm, deskEn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">{t(lang, 'serialPhone')}</label>
                  <input
                    type="text"
                    value={extForm.phone}
                    onChange={(e) => setExtForm({ ...extForm, phone: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{t(lang, 'extensionNumber')}</label>
                  <input
                    type="text"
                    value={extForm.extension}
                    onChange={(e) => setExtForm({ ...extForm, extension: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">{t(lang, 'building')}</label>
                  <select
                    value={extForm.buildingId}
                    onChange={(e) => setExtForm({ ...extForm, buildingId: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  >
                    {snapshot.buildings.map((b) => (
                      <option key={b.id} value={b.id}>
                        {lang === 'bn' ? b.nameBn : b.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{t(lang, 'floor')}</label>
                  <input
                    type="text"
                    value={extForm.floorLabel}
                    onChange={(e) => setExtForm({ ...extForm, floorLabel: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{t(lang, 'room')}</label>
                  <input
                    type="text"
                    value={extForm.roomNumber}
                    onChange={(e) => setExtForm({ ...extForm, roomNumber: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">নোট (বাংলা)</label>
                <input
                  type="text"
                  value={extForm.notesBn}
                  onChange={(e) => setExtForm({ ...extForm, notesBn: e.target.value })}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setExtModalOpen(false)}
                  className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                >
                  {t(lang, 'cancel')}
                </button>
                <button
                  type="submit"
                  className="min-h-[42px] px-5 py-2 rounded-xl bg-[#0F294A] dark:bg-teal-600 text-white text-xs font-semibold"
                >
                  {t(lang, 'save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Test Price Add/Edit Modal */}
      {priceModalOpen && isAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 my-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0F294A] dark:text-white">
                {editingPriceId
                  ? lang === 'bn'
                    ? 'টেস্টের মূল্য সম্পাদনা'
                    : 'Edit Test Price'
                  : lang === 'bn'
                  ? 'নতুন টেস্টের মূল্য যোগ'
                  : 'Add Test Price'}
              </h3>
              <button
                type="button"
                onClick={() => setPriceModalOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSavePrice} className="space-y-3 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">বিভাগ / ক্যাটাগরি (বাংলা)</label>
                  <input
                    type="text"
                    value={priceForm.categoryBn}
                    onChange={(e) => setPriceForm({ ...priceForm, categoryBn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Category (English)</label>
                  <input
                    type="text"
                    value={priceForm.categoryEn}
                    onChange={(e) => setPriceForm({ ...priceForm, categoryEn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">টেস্টের নাম (বাংলা)</label>
                  <input
                    type="text"
                    value={priceForm.testNameBn}
                    onChange={(e) => setPriceForm({ ...priceForm, testNameBn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Test Name (English)</label>
                  <input
                    type="text"
                    value={priceForm.testNameEn}
                    onChange={(e) => setPriceForm({ ...priceForm, testNameEn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">{t(lang, 'testPrice')}</label>
                  <input
                    type="text"
                    value={priceForm.price}
                    onChange={(e) => setPriceForm({ ...priceForm, price: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">রুম / ইউনিট তথ্য</label>
                  <input
                    type="text"
                    value={priceForm.roomInfoBn}
                    onChange={(e) => setPriceForm({ ...priceForm, roomInfoBn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPriceModalOpen(false)}
                  className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                >
                  {t(lang, 'cancel')}
                </button>
                <button
                  type="submit"
                  className="min-h-[42px] px-5 py-2 rounded-xl bg-[#0F294A] dark:bg-teal-600 text-white text-xs font-semibold"
                >
                  {t(lang, 'save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

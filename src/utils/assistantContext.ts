import { DatabaseSnapshot } from '../types';
import { DAY_NAMES, formatDateReadable, formatTime12h } from '../i18n/translations';
import {
  addDaysIsoDate,
  formatDayRange,
  getTodayIsoDate,
  groupWeeklySchedules,
  resolveDoctorAvailabilityForDate,
} from './scheduleEngine';

export function buildHospitalAssistantContext(snapshot: DatabaseSnapshot): string {
  const today = getTodayIsoDate();
  const deptMap = new Map(snapshot.departments.map((d) => [d.id, d]));
  const bldMap = new Map(snapshot.buildings.map((b) => [b.id, b]));

  const lines: string[] = [];
  lines.push(`Hospital: Dhaka Central International Medical College & Hospital (DCIMCH)`);
  lines.push(`Today Date: ${today} (${formatDateReadable(today, 'en')})`);
  lines.push(`Central Hotline: 10651, 09610910651 | 24/7 Ambulance: 01409967531`);
  lines.push('');

  lines.push('--- DEPARTMENTS (Priority Order) ---');
  snapshot.departments.forEach((d) => {
    lines.push(`${d.code}: ${d.nameEn} | ${d.nameBn}`);
  });
  lines.push('');

  lines.push('--- DOCTORS & TODAY AVAILABILITY ---');
  snapshot.doctors.forEach((doc) => {
    const dept = deptMap.get(doc.departmentId);
    const bld = bldMap.get(doc.buildingId);
    const avail = resolveDoctorAvailabilityForDate(
      doc,
      today,
      snapshot.weeklySchedules,
      snapshot.doctorLeaves,
      snapshot.scheduleOverrides
    );
    const grouped = groupWeeklySchedules(
      snapshot.weeklySchedules.filter((w) => w.doctorId === doc.id && w.isActive)
    );
    const weeklyStr = grouped
      .map(
        (g) =>
          `${formatDayRange(g.days, 'en', DAY_NAMES)} ${formatTime12h(g.startTime, 'en')}-${formatTime12h(g.endTime, 'en')}`
      )
      .join('; ');

    let statusStr = avail.isAvailable
      ? `AVAILABLE TODAY (${avail.slots.map((s) => `${s.startTime}-${s.endTime}`).join(', ')})`
      : avail.source === 'LEAVE'
      ? `ON LEAVE / CHAMBER CLOSED (went on leave: ${avail.leaveStartDate || today}, leave ends: ${avail.leaveEndDate || today}, returns: ${addDaysIsoDate(avail.leaveEndDate || today, 1)}${avail.reasonEn ? ` - ${avail.reasonEn}` : ''})`
      : avail.source === 'CANCELLED_OVERRIDE'
      ? `CANCELLED TODAY (${avail.reasonEn || ''})`
      : avail.source === 'INACTIVE'
      ? 'INACTIVE'
      : 'NOT SCHEDULED TODAY';

    lines.push(
      `• ${doc.nameEn} (${doc.nameBn}) | Code: ${doc.doctorCode} | Dept: ${dept?.nameEn || doc.departmentId} | Degrees: ${doc.degrees} | Room: ${doc.roomNumber} (${bld?.nameEn || ''}, ${doc.liftLevel || doc.floor}) | Serial: ${doc.serialPhone} | Fee: ${doc.freshVisitFee || 'Call desk'} | Weekly: ${weeklyStr || 'By appointment'} | Today Status: ${statusStr}${doc.treatedConditionsEn ? ` | Treats: ${doc.treatedConditionsEn}` : ''}`
    );
  });
  lines.push('');

  if (snapshot.hospitalExtensions && snapshot.hospitalExtensions.length > 0) {
    lines.push('--- EMERGENCY & BUILDING IP / EXTENSIONS ---');
    snapshot.hospitalExtensions.forEach((ext) => {
      const bld = bldMap.get(ext.buildingId);
      lines.push(
        `• ${ext.deskEn} (${ext.deskBn}) | Phone: ${ext.phone} | IP/Ext: ${ext.extension} | ${bld?.nameEn || ''} ${ext.floorLabel} Room ${ext.roomNumber}${ext.notesEn ? ` | ${ext.notesEn}` : ''}`
      );
    });
    lines.push('');
  }

  if (snapshot.hospitalUnits && snapshot.hospitalUnits.length > 0) {
    lines.push('--- CABIN, ICU, HDU, NICU, CCU & WARD UNITS ---');
    snapshot.hospitalUnits.forEach((u) => {
      const bld = bldMap.get(u.buildingId);
      lines.push(
        `• [${u.unitCode}] ${u.titleEn} (${u.titleBn}) | ${bld?.nameEn || ''} ${u.floorLabelEn} | IP: ${u.ipNumber} | Phone: ${u.phone} | Hours: ${u.visitingHoursEn} | Details: ${u.detailsEn}`
      );
    });
    lines.push('');
  }

  if (snapshot.usgSchedules && snapshot.usgSchedules.length > 0) {
    lines.push('--- USG TIMING & DUTY DOCTORS ---');
    snapshot.usgSchedules.forEach((usg) => {
      lines.push(
        `• ${usg.shiftLabelEn} (${usg.shiftLabelBn}) | Days: ${usg.daysEn} | Time: ${usg.timeWindow} | Doctor: ${usg.doctorNameEn} (${usg.doctorNameBn}) | Location: ${usg.locationEn} | Notes: ${usg.notesEn}`
      );
    });
    lines.push('');
  }

  if (snapshot.hospitalTestPrices && snapshot.hospitalTestPrices.length > 0) {
    lines.push('--- DIAGNOSTIC TESTS, PRICES & PREPARATION RULES ---');
    snapshot.hospitalTestPrices.forEach((tp) => {
      lines.push(
        `• ${tp.testNameEn} (${tp.testNameBn}) | Price: ${tp.price} | Location: ${tp.roomInfoEn}${tp.prepRulesEn ? ` | Prep Rules: ${tp.prepRulesEn}` : ''}`
      );
    });
    lines.push('');
  }

  return lines.join('\n');
}

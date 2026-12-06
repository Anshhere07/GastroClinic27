# Book an Appointment — Gastro Clinic 27

> Online appointment request workflow for Gastro Clinic 27's 5 regional clinics in Shahjahanpur district.

- **Canonical URL:** https://www.gastroclinic27.com/appointment
- **Form Anchor:** https://www.gastroclinic27.com/appointment#appointment-form
- **Submission Backend:** Web3Forms (`POST https://api.web3forms.com/submit`, requires `VITE_WEB3FORMS_KEY`)
- **Confirmation SLA:** Requests are confirmed via SMS or WhatsApp within 30 minutes during working hours (Mon–Sat, 10 AM – 6 PM).

## Validated Form Fields

- `type`: Consultation type (`In-Person`)
- `name`: Patient full name (required)
- `mobile`: 10-digit Indian mobile number matching `/^[6-9]\d{9}$/` (required)
- `age`: Numeric age `1–120` (required)
- `gender`: Selected gender (required)
- `clinic`: Clinic ID `1–5` (required; supports `?clinic=<id>` query parameter)
- `date`: Preferred date within next 90 days, validated against clinic OPD days (required)
- `time`: Preferred slot from `clinicTimeSlots[clinic]` (required)
- `symptoms`: Optional symptoms/reason description

## Clinic OPD Day Rules & Time Slots

- **Clinic 1 — Shahjahanpur** (Monday to Saturday): 2:00 PM, 2:30 PM, 3:00 PM, 3:30 PM, 4:00 PM, 4:30 PM, 5:00 PM, 5:30 PM
- **Clinic 2 — Nigohi** (Fridays only): 10:00 AM, 10:30 AM, 11:00 AM, 11:30 AM, 12:00 PM, 12:30 PM
- **Clinic 3 — Shahabad** (Tuesdays only): 10:00 AM, 10:30 AM, 11:00 AM, 11:30 AM, 12:00 PM, 12:30 PM
- **Clinic 4 — Tilhar** (Thursdays only): 10:00 AM, 10:30 AM, 11:00 AM, 11:30 AM, 12:00 PM, 12:30 PM
- **Clinic 5 — Powayan** (Sundays only): 2:00 PM, 2:30 PM, 3:00 PM, 3:30 PM, 4:00 PM, 4:30 PM, 5:00 PM, 5:30 PM

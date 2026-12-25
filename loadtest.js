import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: Number(__ENV.VUS) || 50,
  duration: __ENV.DURATION || '1m',
};

const TARGET_URL = __ENV.TARGET_URL || 'http://localhost:4028';

export default function () {
  const res = http.get(TARGET_URL);
  check(res, { 'status was 200': (r) => r.status === 200 });
  sleep(1);
}

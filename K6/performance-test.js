import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
    vus: 1,
    duration: '1s',
};

const BASE_URL = 'https://api-backend.yosuite.net';
const LOGIN_URL = 'https://api-user-account.yosuite.net/api/auth';

export function setup() {
    let loginPayload = JSON.stringify({
        email: "wawoyep961@besenica.com",
        password: "HUG5dkQIJq@"
    });

    let params = {
        headers: {
            'Content-Type': 'application/json'
        }
    };

    let res = http.post(LOGIN_URL, loginPayload, params);
    let token = res.json('data.token');

    return { token };
}

export default function (data) {

    let headers = {
        headers: {
            'Authorization': `Bearer ${data.token}`
        }
    };

    // Employee
    let empPayload = {
        data: JSON.stringify({
            first_name: "QA",
            last_name: "Test",
            email: `qa${Math.random()}@mail.com`
        })
    };

    let empRes = http.post(
        `${BASE_URL}/component/modules/people/employee/e-onboarding-steps/form-component/store-content`,
        empPayload,
        headers
    );

    check(empRes, {
        'Employee created': (r) => r.status === 200
    });

    // Award
    let awardPayload = {
        data: JSON.stringify({
            employee_id: "69ad215e52b0b8a3d20a9eae",
            disburse_date: "2026-04-10",
            award_id: "69cdf844df998483bb0e1bd3"
        })
    };

    let awardRes = http.post(
        `${BASE_URL}/component/modules/appreciations/appreciation/form/form-component/store-content`,
        awardPayload,
        headers
    );

    check(awardRes, {
        'Award created': (r) => r.status === 200
    });

    // Announcement
    let annPayload = {
        data: JSON.stringify({
            title: "Load Test",
            applicable_scope: "all",
            content: "Performance testing"
        })
    };

    let annRes = http.post(
        `${BASE_URL}/component/modules/announcements/announcement/form/form-component/store-content`,
        annPayload,
        headers
    );

    check(annRes, {
        'Announcement created': (r) => r.status === 200
    });

    sleep(1);
}
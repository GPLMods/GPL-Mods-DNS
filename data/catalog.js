// Auto-generated verified iOS DNS, Certs, IPAs & Direct Installer catalog (zero demo data)
window.GPL_CATALOG = {
  "dnsProfiles": [
    {
      "id": "gplmods-antirevoke",
      "name": "GPL Mods Anti-Revoke Ultra",
      "provider": "GPL Mods",
      "description": "Official GPL Mods local DoH sink blocking 39 Apple OCSP, CRL, PPQ, and AppAttest revocation domains without routing normal traffic through third-party DNS.",
      "configUrl": "./profiles/gplmods-antirevoke.mobileconfig",
      "mirrorUrl": "",
      "iconUrl": "./favicon.png",
      "isRecommended": true,
      "tags": [
        "antirevoke",
        "gplmods",
        "dnsprofile",
        "applecertificates"
      ],
      "dohUrl": "https://localhost.direct",
      "blockedDomains": [
        "ocsp.apple.com",
        "ocsp2.apple.com",
        "ocsp2-lb.apple.com",
        "ocsp2-lb.apple.com.akadns.net",
        "ocsp2.g.aaplimg.com",
        "ocsp-lb.apple.com.akadns.net",
        "ocsp.apple.com.edgekey.net",
        "ocsp2.apple.com.edgekey.net",
        "ocsp2.apple.com.edgesuite.net",
        "ocsp-a.g.aaplimg.com",
        "ocsp3.apple.com",
        "ocsp4.apple.com",
        "valid.apple.com",
        "valid.apple.com.akadns.net",
        "valid.apple.com.edgekey.net",
        "valid-apple.g.aaplimg.com",
        "crl.apple.com",
        "crl2.apple.com",
        "crl3.apple.com",
        "crl.apple.com.akadns.net",
        "crl.apple.com.edgekey.net",
        "crl.g.aaplimg.com",
        "certs.apple.com",
        "certs.apple.com.edgekey.net",
        "certs.g.aaplimg.com",
        "appattest.apple.com",
        "ppq.apple.com",
        "ppq-ext.v.aaplimg.com",
        "vpp.itunes.apple.com",
        "axm-app.apple.com",
        "comm-cohort.ess.apple.com",
        "comm-main.ess.apple.com",
        "guzzoni-apple-com.v.aaplimg.com",
        "crl.digicert.com",
        "crl3.digicert.com",
        "crl4.digicert.com",
        "ocsp.digicert.com",
        "ocsp.digicert.cn",
        "crl.entrust.net"
      ]
    },
    {
      "id": "khoindvn-dns",
      "name": "Khoindvn Anti-Revoke DNS",
      "provider": "Khoindvn",
      "description": "Signed Khoindvn Anti-Revoke DNS profile with Cloudflare/Google fallback addresses and enterprise certificate protection.",
      "configUrl": "./profiles/khoindvn.mobileconfig",
      "mirrorUrl": "https://github.com/dns-khoindvn/oci-auto-vm/releases/download/DNS/khoindvn.mobileconfig",
      "altMirrorUrl": "https://khoindvn.com/api/DNSANTI.mobileconfig",
      "iconUrl": "./icons/khoindvn.webp",
      "isRecommended": true,
      "tags": [
        "antirevoke",
        "dnsprofile",
        "khoindvn",
        "applecertificates"
      ],
      "dohUrl": "https://khoindvn.io.vn",
      "blockedDomains": [
        "ocsp.apple.com",
        "ocsp2.apple.com",
        "ocsp-lb.apple.com.akadns.net",
        "ocsp.apple.com.edgekey.net",
        "ocsp2.apple.com.edgekey.net",
        "valid.apple.com",
        "valid.apple.com.akadns.net",
        "valid.apple.com.edgekey.net",
        "crl.apple.com",
        "crl.apple.com.akadns.net",
        "crl.apple.com.edgekey.net",
        "certs.apple.com",
        "certs.apple.com.edgekey.net",
        "crl.entrust.net",
        "crl3.digicert.com",
        "crl4.digicert.com",
        "ocsp.digicert.cn",
        "ocsp.digicert.com"
      ]
    },
    {
      "id": "applejr-dns",
      "name": "AppleJr Anti-Revoke DNS",
      "provider": "AppleJr",
      "description": "Signed AppleJr Anti-Revoke DNS profile powered by NovaDNS DoH with AllowFailover disabled for strict OCSP blocking.",
      "configUrl": "./profiles/AppleJr_AntiRevoke_Single.mobileconfig",
      "mirrorUrl": "https://applejr.ipadownloads.com/signed/panel/AppleJr_AntiRevoke_Single.mobileconfig",
      "iconUrl": "./icons/applejr.jpg",
      "isRecommended": false,
      "tags": [
        "antirevoke",
        "dnsprofile",
        "applejr",
        "applecertificates"
      ],
      "dohUrl": "https://novadns.novadev.vip/dns-query",
      "blockedDomains": [
        "ocsp.apple.com",
        "ocsp2.apple.com",
        "ocsp3.apple.com",
        "ocsp4.apple.com",
        "ocsp-a.g.aaplimg.com",
        "ocsp2.g.aaplimg.com",
        "ocsp2.apple.com.edgesuite.net",
        "valid.apple.com",
        "valid-apple.g.aaplimg.com",
        "crl.apple.com",
        "crl.g.aaplimg.com",
        "certs.apple.com",
        "certs.g.aaplimg.com",
        "appattest.apple.com",
        "ppq.apple.com",
        "ppq-ext.v.aaplimg.com",
        "usw2-ppq-ext-prod.apple.com",
        "use1-ppq-ext-prod.apple.com",
        "ppq-st-ext.itunes.apple.com",
        "mesu.apple.com",
        "gdmf.apple.com",
        "vpp.itunes.apple.com",
        "axm-app.apple.com",
        "guzzoni-apple-com.v.aaplimg.com",
        "comm-cohort.ess.apple.com",
        "comm-main.ess.apple.com"
      ]
    },
    {
      "id": "skibidi-dns",
      "name": "Skibidi Tech Anti-Revoke DNS",
      "provider": "Skibidi Tech",
      "description": "Signed Skibidi Tech Anti-Revoke & Blacklist Bypass DNS profile via Cloudflare Gateway DoH.",
      "configUrl": "./profiles/skibidi.mobileconfig",
      "mirrorUrl": "https://skibiditech.co/skibidi.mobileconfig",
      "iconUrl": "./icons/skibiditech.jpg",
      "isRecommended": false,
      "tags": [
        "antirevoke",
        "dnsprofile",
        "skibidi",
        "applecertificates"
      ],
      "dohUrl": "https://vevrl9air2.cloudflare-gateway.com/dns-query",
      "blockedDomains": [
        "ocsp.apple.com",
        "ocsp2.apple.com",
        "mesu.apple.com",
        "valid.apple.com",
        "crl.apple.com",
        "certs.apple.com",
        "appattest.apple.com",
        "vpp.itunes.apple.com",
        "guzzoni-apple-com.v.aaplimg.com",
        "gdmf.apple.com",
        "axm-app.apple.com",
        "comm-cohort.ess.apple.com",
        "comm-main.ess.apple.com"
      ]
    },
    {
      "id": "osign-dns",
      "name": "OSign Config Profile (CR+PV+OTA)",
      "provider": "OSign Team",
      "description": "Signed multi-mode OSign profile blocking certificate revokes, privacy telemetry, and iOS OTA updates locally via localhost.direct.",
      "configUrl": "./profiles/Osign-CP_signed.mobileconfig",
      "mirrorUrl": "",
      "iconUrl": "./icons/osign.png",
      "isRecommended": false,
      "tags": [
        "antirevoke",
        "dnsprofile",
        "osign",
        "applecertificates"
      ],
      "dohUrl": "https://localhost.direct",
      "blockedDomains": [
        "ocsp.apple.com",
        "ocsp2.apple.com",
        "ocsp2-lb.apple.com",
        "ocsp2.g.aaplimg.com",
        "ocsp2-lb.apple.com.akadns.net",
        "valid.apple.com",
        "crl.apple.com",
        "crl2.apple.com",
        "crl3.apple.com",
        "certs.apple.com",
        "appattest.apple.com",
        "vpp.itunes.apple.com",
        "gdmf.apple.com",
        "ppq.apple.com",
        "crl.digicert.com",
        "crl2.digicert.com",
        "crl3.digicert.com",
        "crl4.digicert.com",
        "crl5.digicert.com",
        "ocsp.digicert.cn",
        "ocsp.digicert.com"
      ]
    }
  ],
  "installerGroups": [
    {
      "id": "skibidi-esign",
      "provider": "Skibidi Tech",
      "providerUrl": "https://skibiditech.co/app.html",
      "providerIcon": "./icons/skibiditech.jpg",
      "name": "Skibidi Tech — ESign Builds",
      "status": "Signed",
      "apps": [
        {
          "appName": "ESign (NAVECO Ltd)",
          "shortName": "ESign",
          "certName": "NAVECO Ltd",
          "certId": "2PFVB5K8JL",
          "bundleId": "com.skibidi.esign",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.esign&certID=2PFVB5K8JL&name=ESign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.esign%26certID%3D2PFVB5K8JL%26name%3DESign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "esign",
            "esign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with NAVECO Ltd via Skibidi Tech."
        },
        {
          "appName": "ESign (Ecolab Inc)",
          "shortName": "ESign",
          "certName": "Ecolab Inc",
          "certId": "3YYH3MTSSU",
          "bundleId": "com.skibidi.esign",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.esign&certID=3YYH3MTSSU&name=ESign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.esign%26certID%3D3YYH3MTSSU%26name%3DESign",
          "featured": true,
          "badge": "Featured",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "esign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Ecolab Inc via Skibidi Tech."
        },
        {
          "appName": "ESign (Moving Increasingly Interconnected Technology Co., Ltd)",
          "shortName": "ESign",
          "certName": "Moving Increasingly Interconnected Technology Co., Ltd",
          "certId": "58233P998V",
          "bundleId": "com.skibidi.esign",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.esign&certID=58233P998V&name=ESign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.esign%26certID%3D58233P998V%26name%3DESign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "esign",
            "esign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly Interconnected Technology Co., Ltd via Skibidi Tech."
        },
        {
          "appName": "ESign (Viet Nam Rubber Group Limited)",
          "shortName": "ESign",
          "certName": "Viet Nam Rubber Group Limited",
          "certId": "6HA726GFFJ",
          "bundleId": "com.skibidi.esign",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.esign&certID=6HA726GFFJ&name=ESign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.esign%26certID%3D6HA726GFFJ%26name%3DESign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "esign",
            "esign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber Group Limited via Skibidi Tech."
        },
        {
          "appName": "ESign (Vietnam Electricity)",
          "shortName": "ESign",
          "certName": "Vietnam Electricity",
          "certId": "7P4G33HM5K",
          "bundleId": "com.skibidi.esign",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.esign&certID=7P4G33HM5K&name=ESign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.esign%26certID%3D7P4G33HM5K%26name%3DESign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "esign",
            "esign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Vietnam Electricity via Skibidi Tech."
        },
        {
          "appName": "ESign (Chengdu Railway Bureau)",
          "shortName": "ESign",
          "certName": "Chengdu Railway Bureau",
          "certId": "A9HAF6NT6S",
          "bundleId": "com.skibidi.esign",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.esign&certID=A9HAF6NT6S&name=ESign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.esign%26certID%3DA9HAF6NT6S%26name%3DESign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "esign",
            "esign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Chengdu Railway Bureau via Skibidi Tech."
        },
        {
          "appName": "ESign (HSBC Bank plc)",
          "shortName": "ESign",
          "certName": "HSBC Bank plc",
          "certId": "B8BGPMF2XK",
          "bundleId": "com.skibidi.esign",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.esign&certID=B8BGPMF2XK&name=ESign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.esign%26certID%3DB8BGPMF2XK%26name%3DESign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "esign",
            "esign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with HSBC Bank plc via Skibidi Tech."
        },
        {
          "appName": "ESign (China Telecom Corporation Limited)",
          "shortName": "ESign",
          "certName": "China Telecom Corporation Limited",
          "certId": "JSVM68ZU8Z",
          "bundleId": "com.skibidi.esign",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.esign&certID=JSVM68ZU8Z&name=ESign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.esign%26certID%3DJSVM68ZU8Z%26name%3DESign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "esign",
            "esign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom Corporation Limited via Skibidi Tech."
        },
        {
          "appName": "ESign (Jiangsu Simcere Pharmaceutical Co.,Ltd)",
          "shortName": "ESign",
          "certName": "Jiangsu Simcere Pharmaceutical Co.,Ltd",
          "certId": "VD7465CKUB",
          "bundleId": "com.skibidi.esign",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.esign&certID=VD7465CKUB&name=ESign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.esign%26certID%3DVD7465CKUB%26name%3DESign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "esign",
            "esign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere Pharmaceutical Co.,Ltd via Skibidi Tech."
        },
        {
          "appName": "ESign (National Oilwell Varco, Inc.)",
          "shortName": "ESign",
          "certName": "National Oilwell Varco, Inc.",
          "certId": "ZDV8SQG3XZ",
          "bundleId": "com.skibidi.esign",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.esign&certID=ZDV8SQG3XZ&name=ESign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.esign%26certID%3DZDV8SQG3XZ%26name%3DESign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "esign",
            "esign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with National Oilwell Varco, Inc. via Skibidi Tech."
        },
        {
          "appName": "ESign (VINWASH COMPANY LIMITED)",
          "shortName": "ESign",
          "certName": "VINWASH COMPANY LIMITED",
          "certId": "ZN438TT4S3",
          "bundleId": "com.skibidi.esign",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.esign&certID=ZN438TT4S3&name=ESign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.esign%26certID%3DZN438TT4S3%26name%3DESign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "esign",
            "esign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with VINWASH COMPANY LIMITED via Skibidi Tech."
        },
        {
          "appName": "ESign (Beihang University)",
          "shortName": "ESign",
          "certName": "Beihang University",
          "certId": "ZXB3TS7QD4",
          "bundleId": "com.skibidi.esign",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.esign&certID=ZXB3TS7QD4&name=ESign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.esign%26certID%3DZXB3TS7QD4%26name%3DESign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "esign",
            "esign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Beihang University via Skibidi Tech."
        }
      ]
    },
    {
      "id": "skibidi-ksign",
      "provider": "Skibidi Tech",
      "providerUrl": "https://skibiditech.co/app.html",
      "providerIcon": "./icons/skibiditech.jpg",
      "name": "Skibidi Tech — KSign Builds",
      "status": "Signed",
      "apps": [
        {
          "appName": "KSign (NAVECO Ltd)",
          "shortName": "KSign",
          "certName": "NAVECO Ltd",
          "certId": "2PFVB5K8JL",
          "bundleId": "nya.skibidi.ksign",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=nya.skibidi.ksign&certID=2PFVB5K8JL&name=KSign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dnya.skibidi.ksign%26certID%3D2PFVB5K8JL%26name%3DKSign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "ksign",
            "ksign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with NAVECO Ltd via Skibidi Tech."
        },
        {
          "appName": "KSign (Ecolab Inc)",
          "shortName": "KSign",
          "certName": "Ecolab Inc",
          "certId": "3YYH3MTSSU",
          "bundleId": "nya.skibidi.ksign",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=nya.skibidi.ksign&certID=3YYH3MTSSU&name=KSign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dnya.skibidi.ksign%26certID%3D3YYH3MTSSU%26name%3DKSign",
          "featured": true,
          "badge": "Featured",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "ksign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Ecolab Inc via Skibidi Tech."
        },
        {
          "appName": "KSign (Moving Increasingly Interconnected Technology Co., Ltd)",
          "shortName": "KSign",
          "certName": "Moving Increasingly Interconnected Technology Co., Ltd",
          "certId": "58233P998V",
          "bundleId": "nya.skibidi.ksign",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=nya.skibidi.ksign&certID=58233P998V&name=KSign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dnya.skibidi.ksign%26certID%3D58233P998V%26name%3DKSign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "ksign",
            "ksign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly Interconnected Technology Co., Ltd via Skibidi Tech."
        },
        {
          "appName": "KSign (Viet Nam Rubber Group Limited)",
          "shortName": "KSign",
          "certName": "Viet Nam Rubber Group Limited",
          "certId": "6HA726GFFJ",
          "bundleId": "nya.skibidi.ksign",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=nya.skibidi.ksign&certID=6HA726GFFJ&name=KSign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dnya.skibidi.ksign%26certID%3D6HA726GFFJ%26name%3DKSign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "ksign",
            "ksign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber Group Limited via Skibidi Tech."
        },
        {
          "appName": "KSign (Vietnam Electricity)",
          "shortName": "KSign",
          "certName": "Vietnam Electricity",
          "certId": "7P4G33HM5K",
          "bundleId": "nya.skibidi.ksign",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=nya.skibidi.ksign&certID=7P4G33HM5K&name=KSign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dnya.skibidi.ksign%26certID%3D7P4G33HM5K%26name%3DKSign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "ksign",
            "ksign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Vietnam Electricity via Skibidi Tech."
        },
        {
          "appName": "KSign (Chengdu Railway Bureau)",
          "shortName": "KSign",
          "certName": "Chengdu Railway Bureau",
          "certId": "A9HAF6NT6S",
          "bundleId": "nya.skibidi.ksign",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=nya.skibidi.ksign&certID=A9HAF6NT6S&name=KSign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dnya.skibidi.ksign%26certID%3DA9HAF6NT6S%26name%3DKSign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "ksign",
            "ksign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Chengdu Railway Bureau via Skibidi Tech."
        },
        {
          "appName": "KSign (HSBC Bank plc)",
          "shortName": "KSign",
          "certName": "HSBC Bank plc",
          "certId": "B8BGPMF2XK",
          "bundleId": "nya.skibidi.ksign",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=nya.skibidi.ksign&certID=B8BGPMF2XK&name=KSign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dnya.skibidi.ksign%26certID%3DB8BGPMF2XK%26name%3DKSign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "ksign",
            "ksign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with HSBC Bank plc via Skibidi Tech."
        },
        {
          "appName": "KSign (China Telecom Corporation Limited)",
          "shortName": "KSign",
          "certName": "China Telecom Corporation Limited",
          "certId": "JSVM68ZU8Z",
          "bundleId": "nya.skibidi.ksign",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=nya.skibidi.ksign&certID=JSVM68ZU8Z&name=KSign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dnya.skibidi.ksign%26certID%3DJSVM68ZU8Z%26name%3DKSign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "ksign",
            "ksign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom Corporation Limited via Skibidi Tech."
        },
        {
          "appName": "KSign (Jiangsu Simcere Pharmaceutical Co.,Ltd)",
          "shortName": "KSign",
          "certName": "Jiangsu Simcere Pharmaceutical Co.,Ltd",
          "certId": "VD7465CKUB",
          "bundleId": "nya.skibidi.ksign",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=nya.skibidi.ksign&certID=VD7465CKUB&name=KSign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dnya.skibidi.ksign%26certID%3DVD7465CKUB%26name%3DKSign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "ksign",
            "ksign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere Pharmaceutical Co.,Ltd via Skibidi Tech."
        },
        {
          "appName": "KSign (National Oilwell Varco, Inc.)",
          "shortName": "KSign",
          "certName": "National Oilwell Varco, Inc.",
          "certId": "ZDV8SQG3XZ",
          "bundleId": "nya.skibidi.ksign",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=nya.skibidi.ksign&certID=ZDV8SQG3XZ&name=KSign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dnya.skibidi.ksign%26certID%3DZDV8SQG3XZ%26name%3DKSign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "ksign",
            "ksign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with National Oilwell Varco, Inc. via Skibidi Tech."
        },
        {
          "appName": "KSign (VINWASH COMPANY LIMITED)",
          "shortName": "KSign",
          "certName": "VINWASH COMPANY LIMITED",
          "certId": "ZN438TT4S3",
          "bundleId": "nya.skibidi.ksign",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=nya.skibidi.ksign&certID=ZN438TT4S3&name=KSign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dnya.skibidi.ksign%26certID%3DZN438TT4S3%26name%3DKSign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "ksign",
            "ksign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with VINWASH COMPANY LIMITED via Skibidi Tech."
        },
        {
          "appName": "KSign (Beihang University)",
          "shortName": "KSign",
          "certName": "Beihang University",
          "certId": "ZXB3TS7QD4",
          "bundleId": "nya.skibidi.ksign",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=nya.skibidi.ksign&certID=ZXB3TS7QD4&name=KSign",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dnya.skibidi.ksign%26certID%3DZXB3TS7QD4%26name%3DKSign",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "ksign",
            "ksign",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Beihang University via Skibidi Tech."
        }
      ]
    },
    {
      "id": "skibidi-feather",
      "provider": "Skibidi Tech",
      "providerUrl": "https://skibiditech.co/app.html",
      "providerIcon": "./icons/skibiditech.jpg",
      "name": "Skibidi Tech — Feather Builds",
      "status": "Signed",
      "apps": [
        {
          "appName": "Feather (NAVECO Ltd)",
          "shortName": "Feather",
          "certName": "NAVECO Ltd",
          "certId": "2PFVB5K8JL",
          "bundleId": "kh.skibidi.feather",
          "iconUrl": "./icons/feather.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=kh.skibidi.feather&certID=2PFVB5K8JL&name=Feather",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dkh.skibidi.feather%26certID%3D2PFVB5K8JL%26name%3DFeather",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "feather",
            "feather",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with NAVECO Ltd via Skibidi Tech."
        },
        {
          "appName": "Feather (Ecolab Inc)",
          "shortName": "Feather",
          "certName": "Ecolab Inc",
          "certId": "3YYH3MTSSU",
          "bundleId": "kh.skibidi.feather",
          "iconUrl": "./icons/feather.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=kh.skibidi.feather&certID=3YYH3MTSSU&name=Feather",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dkh.skibidi.feather%26certID%3D3YYH3MTSSU%26name%3DFeather",
          "featured": true,
          "badge": "Featured",
          "badgeClass": "badge-signed",
          "tags": [
            "feather",
            "feather",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Ecolab Inc via Skibidi Tech."
        },
        {
          "appName": "Feather (Moving Increasingly Interconnected Technology Co., Ltd)",
          "shortName": "Feather",
          "certName": "Moving Increasingly Interconnected Technology Co., Ltd",
          "certId": "58233P998V",
          "bundleId": "kh.skibidi.feather",
          "iconUrl": "./icons/feather.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=kh.skibidi.feather&certID=58233P998V&name=Feather",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dkh.skibidi.feather%26certID%3D58233P998V%26name%3DFeather",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "feather",
            "feather",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly Interconnected Technology Co., Ltd via Skibidi Tech."
        },
        {
          "appName": "Feather (Viet Nam Rubber Group Limited)",
          "shortName": "Feather",
          "certName": "Viet Nam Rubber Group Limited",
          "certId": "6HA726GFFJ",
          "bundleId": "kh.skibidi.feather",
          "iconUrl": "./icons/feather.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=kh.skibidi.feather&certID=6HA726GFFJ&name=Feather",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dkh.skibidi.feather%26certID%3D6HA726GFFJ%26name%3DFeather",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "feather",
            "feather",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber Group Limited via Skibidi Tech."
        },
        {
          "appName": "Feather (Vietnam Electricity)",
          "shortName": "Feather",
          "certName": "Vietnam Electricity",
          "certId": "7P4G33HM5K",
          "bundleId": "kh.skibidi.feather",
          "iconUrl": "./icons/feather.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=kh.skibidi.feather&certID=7P4G33HM5K&name=Feather",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dkh.skibidi.feather%26certID%3D7P4G33HM5K%26name%3DFeather",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "feather",
            "feather",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Vietnam Electricity via Skibidi Tech."
        },
        {
          "appName": "Feather (Chengdu Railway Bureau)",
          "shortName": "Feather",
          "certName": "Chengdu Railway Bureau",
          "certId": "A9HAF6NT6S",
          "bundleId": "kh.skibidi.feather",
          "iconUrl": "./icons/feather.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=kh.skibidi.feather&certID=A9HAF6NT6S&name=Feather",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dkh.skibidi.feather%26certID%3DA9HAF6NT6S%26name%3DFeather",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "feather",
            "feather",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Chengdu Railway Bureau via Skibidi Tech."
        },
        {
          "appName": "Feather (HSBC Bank plc)",
          "shortName": "Feather",
          "certName": "HSBC Bank plc",
          "certId": "B8BGPMF2XK",
          "bundleId": "kh.skibidi.feather",
          "iconUrl": "./icons/feather.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=kh.skibidi.feather&certID=B8BGPMF2XK&name=Feather",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dkh.skibidi.feather%26certID%3DB8BGPMF2XK%26name%3DFeather",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "feather",
            "feather",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with HSBC Bank plc via Skibidi Tech."
        },
        {
          "appName": "Feather (China Telecom Corporation Limited)",
          "shortName": "Feather",
          "certName": "China Telecom Corporation Limited",
          "certId": "JSVM68ZU8Z",
          "bundleId": "kh.skibidi.feather",
          "iconUrl": "./icons/feather.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=kh.skibidi.feather&certID=JSVM68ZU8Z&name=Feather",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dkh.skibidi.feather%26certID%3DJSVM68ZU8Z%26name%3DFeather",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "feather",
            "feather",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom Corporation Limited via Skibidi Tech."
        },
        {
          "appName": "Feather (Jiangsu Simcere Pharmaceutical Co.,Ltd)",
          "shortName": "Feather",
          "certName": "Jiangsu Simcere Pharmaceutical Co.,Ltd",
          "certId": "VD7465CKUB",
          "bundleId": "kh.skibidi.feather",
          "iconUrl": "./icons/feather.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=kh.skibidi.feather&certID=VD7465CKUB&name=Feather",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dkh.skibidi.feather%26certID%3DVD7465CKUB%26name%3DFeather",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "feather",
            "feather",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere Pharmaceutical Co.,Ltd via Skibidi Tech."
        },
        {
          "appName": "Feather (National Oilwell Varco, Inc.)",
          "shortName": "Feather",
          "certName": "National Oilwell Varco, Inc.",
          "certId": "ZDV8SQG3XZ",
          "bundleId": "kh.skibidi.feather",
          "iconUrl": "./icons/feather.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=kh.skibidi.feather&certID=ZDV8SQG3XZ&name=Feather",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dkh.skibidi.feather%26certID%3DZDV8SQG3XZ%26name%3DFeather",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "feather",
            "feather",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with National Oilwell Varco, Inc. via Skibidi Tech."
        },
        {
          "appName": "Feather (VINWASH COMPANY LIMITED)",
          "shortName": "Feather",
          "certName": "VINWASH COMPANY LIMITED",
          "certId": "ZN438TT4S3",
          "bundleId": "kh.skibidi.feather",
          "iconUrl": "./icons/feather.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=kh.skibidi.feather&certID=ZN438TT4S3&name=Feather",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dkh.skibidi.feather%26certID%3DZN438TT4S3%26name%3DFeather",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "feather",
            "feather",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with VINWASH COMPANY LIMITED via Skibidi Tech."
        },
        {
          "appName": "Feather (Beihang University)",
          "shortName": "Feather",
          "certName": "Beihang University",
          "certId": "ZXB3TS7QD4",
          "bundleId": "kh.skibidi.feather",
          "iconUrl": "./icons/feather.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=kh.skibidi.feather&certID=ZXB3TS7QD4&name=Feather",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dkh.skibidi.feather%26certID%3DZXB3TS7QD4%26name%3DFeather",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "feather",
            "feather",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Beihang University via Skibidi Tech."
        }
      ]
    },
    {
      "id": "skibidi-scarlet",
      "provider": "Skibidi Tech",
      "providerUrl": "https://skibiditech.co/app.html",
      "providerIcon": "./icons/skibiditech.jpg",
      "name": "Skibidi Tech — Scarlet Builds",
      "status": "Signed",
      "apps": [
        {
          "appName": "Scarlet (NAVECO Ltd)",
          "shortName": "Scarlet",
          "certName": "NAVECO Ltd",
          "certId": "2PFVB5K8JL",
          "bundleId": "com.skibidi.ScarletPersonal",
          "iconUrl": "./icons/scarlet.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.ScarletPersonal&certID=2PFVB5K8JL&name=Scarlet",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.ScarletPersonal%26certID%3D2PFVB5K8JL%26name%3DScarlet",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "scarlet",
            "scarlet",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with NAVECO Ltd via Skibidi Tech."
        },
        {
          "appName": "Scarlet (Ecolab Inc)",
          "shortName": "Scarlet",
          "certName": "Ecolab Inc",
          "certId": "3YYH3MTSSU",
          "bundleId": "com.skibidi.ScarletPersonal",
          "iconUrl": "./icons/scarlet.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.ScarletPersonal&certID=3YYH3MTSSU&name=Scarlet",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.ScarletPersonal%26certID%3D3YYH3MTSSU%26name%3DScarlet",
          "featured": true,
          "badge": "Featured",
          "badgeClass": "badge-signed",
          "tags": [
            "scarlet",
            "scarlet",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Ecolab Inc via Skibidi Tech."
        },
        {
          "appName": "Scarlet (Moving Increasingly Interconnected Technology Co., Ltd)",
          "shortName": "Scarlet",
          "certName": "Moving Increasingly Interconnected Technology Co., Ltd",
          "certId": "58233P998V",
          "bundleId": "com.skibidi.ScarletPersonal",
          "iconUrl": "./icons/scarlet.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.ScarletPersonal&certID=58233P998V&name=Scarlet",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.ScarletPersonal%26certID%3D58233P998V%26name%3DScarlet",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "scarlet",
            "scarlet",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly Interconnected Technology Co., Ltd via Skibidi Tech."
        },
        {
          "appName": "Scarlet (Viet Nam Rubber Group Limited)",
          "shortName": "Scarlet",
          "certName": "Viet Nam Rubber Group Limited",
          "certId": "6HA726GFFJ",
          "bundleId": "com.skibidi.ScarletPersonal",
          "iconUrl": "./icons/scarlet.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.ScarletPersonal&certID=6HA726GFFJ&name=Scarlet",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.ScarletPersonal%26certID%3D6HA726GFFJ%26name%3DScarlet",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "scarlet",
            "scarlet",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber Group Limited via Skibidi Tech."
        },
        {
          "appName": "Scarlet (Vietnam Electricity)",
          "shortName": "Scarlet",
          "certName": "Vietnam Electricity",
          "certId": "7P4G33HM5K",
          "bundleId": "com.skibidi.ScarletPersonal",
          "iconUrl": "./icons/scarlet.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.ScarletPersonal&certID=7P4G33HM5K&name=Scarlet",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.ScarletPersonal%26certID%3D7P4G33HM5K%26name%3DScarlet",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "scarlet",
            "scarlet",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Vietnam Electricity via Skibidi Tech."
        },
        {
          "appName": "Scarlet (Chengdu Railway Bureau)",
          "shortName": "Scarlet",
          "certName": "Chengdu Railway Bureau",
          "certId": "A9HAF6NT6S",
          "bundleId": "com.skibidi.ScarletPersonal",
          "iconUrl": "./icons/scarlet.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.ScarletPersonal&certID=A9HAF6NT6S&name=Scarlet",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.ScarletPersonal%26certID%3DA9HAF6NT6S%26name%3DScarlet",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "scarlet",
            "scarlet",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Chengdu Railway Bureau via Skibidi Tech."
        },
        {
          "appName": "Scarlet (HSBC Bank plc)",
          "shortName": "Scarlet",
          "certName": "HSBC Bank plc",
          "certId": "B8BGPMF2XK",
          "bundleId": "com.skibidi.ScarletPersonal",
          "iconUrl": "./icons/scarlet.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.ScarletPersonal&certID=B8BGPMF2XK&name=Scarlet",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.ScarletPersonal%26certID%3DB8BGPMF2XK%26name%3DScarlet",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "scarlet",
            "scarlet",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with HSBC Bank plc via Skibidi Tech."
        },
        {
          "appName": "Scarlet (China Telecom Corporation Limited)",
          "shortName": "Scarlet",
          "certName": "China Telecom Corporation Limited",
          "certId": "JSVM68ZU8Z",
          "bundleId": "com.skibidi.ScarletPersonal",
          "iconUrl": "./icons/scarlet.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.ScarletPersonal&certID=JSVM68ZU8Z&name=Scarlet",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.ScarletPersonal%26certID%3DJSVM68ZU8Z%26name%3DScarlet",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "scarlet",
            "scarlet",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom Corporation Limited via Skibidi Tech."
        },
        {
          "appName": "Scarlet (Jiangsu Simcere Pharmaceutical Co.,Ltd)",
          "shortName": "Scarlet",
          "certName": "Jiangsu Simcere Pharmaceutical Co.,Ltd",
          "certId": "VD7465CKUB",
          "bundleId": "com.skibidi.ScarletPersonal",
          "iconUrl": "./icons/scarlet.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.ScarletPersonal&certID=VD7465CKUB&name=Scarlet",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.ScarletPersonal%26certID%3DVD7465CKUB%26name%3DScarlet",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "scarlet",
            "scarlet",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere Pharmaceutical Co.,Ltd via Skibidi Tech."
        },
        {
          "appName": "Scarlet (National Oilwell Varco, Inc.)",
          "shortName": "Scarlet",
          "certName": "National Oilwell Varco, Inc.",
          "certId": "ZDV8SQG3XZ",
          "bundleId": "com.skibidi.ScarletPersonal",
          "iconUrl": "./icons/scarlet.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.ScarletPersonal&certID=ZDV8SQG3XZ&name=Scarlet",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.ScarletPersonal%26certID%3DZDV8SQG3XZ%26name%3DScarlet",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "scarlet",
            "scarlet",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with National Oilwell Varco, Inc. via Skibidi Tech."
        },
        {
          "appName": "Scarlet (VINWASH COMPANY LIMITED)",
          "shortName": "Scarlet",
          "certName": "VINWASH COMPANY LIMITED",
          "certId": "ZN438TT4S3",
          "bundleId": "com.skibidi.ScarletPersonal",
          "iconUrl": "./icons/scarlet.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.ScarletPersonal&certID=ZN438TT4S3&name=Scarlet",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.ScarletPersonal%26certID%3DZN438TT4S3%26name%3DScarlet",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "scarlet",
            "scarlet",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with VINWASH COMPANY LIMITED via Skibidi Tech."
        },
        {
          "appName": "Scarlet (Beihang University)",
          "shortName": "Scarlet",
          "certName": "Beihang University",
          "certId": "ZXB3TS7QD4",
          "bundleId": "com.skibidi.ScarletPersonal",
          "iconUrl": "./icons/scarlet.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.ScarletPersonal&certID=ZXB3TS7QD4&name=Scarlet",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.ScarletPersonal%26certID%3DZXB3TS7QD4%26name%3DScarlet",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "scarlet",
            "scarlet",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Beihang University via Skibidi Tech."
        }
      ]
    },
    {
      "id": "skibidi-sideinstaller",
      "provider": "Skibidi Tech",
      "providerUrl": "https://skibiditech.co/app.html",
      "providerIcon": "./icons/skibiditech.jpg",
      "name": "Skibidi Tech — SideInstaller Builds",
      "status": "Signed",
      "apps": [
        {
          "appName": "SideInstaller (NAVECO Ltd)",
          "shortName": "SideInstaller",
          "certName": "NAVECO Ltd",
          "certId": "2PFVB5K8JL",
          "bundleId": "com.frizzlem.sideinstaller",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.frizzlem.sideinstaller&certID=2PFVB5K8JL&name=SideInstaller",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.frizzlem.sideinstaller%26certID%3D2PFVB5K8JL%26name%3DSideInstaller",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "sideinstaller",
            "sideinstaller",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with NAVECO Ltd via Skibidi Tech."
        },
        {
          "appName": "SideInstaller (Ecolab Inc)",
          "shortName": "SideInstaller",
          "certName": "Ecolab Inc",
          "certId": "3YYH3MTSSU",
          "bundleId": "com.frizzlem.sideinstaller",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.frizzlem.sideinstaller&certID=3YYH3MTSSU&name=SideInstaller",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.frizzlem.sideinstaller%26certID%3D3YYH3MTSSU%26name%3DSideInstaller",
          "featured": true,
          "badge": "Featured",
          "badgeClass": "badge-signed",
          "tags": [
            "sideinstaller",
            "sideinstaller",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Ecolab Inc via Skibidi Tech."
        },
        {
          "appName": "SideInstaller (Moving Increasingly Interconnected Technology Co., Ltd)",
          "shortName": "SideInstaller",
          "certName": "Moving Increasingly Interconnected Technology Co., Ltd",
          "certId": "58233P998V",
          "bundleId": "com.frizzlem.sideinstaller",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.frizzlem.sideinstaller&certID=58233P998V&name=SideInstaller",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.frizzlem.sideinstaller%26certID%3D58233P998V%26name%3DSideInstaller",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "sideinstaller",
            "sideinstaller",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly Interconnected Technology Co., Ltd via Skibidi Tech."
        },
        {
          "appName": "SideInstaller (Viet Nam Rubber Group Limited)",
          "shortName": "SideInstaller",
          "certName": "Viet Nam Rubber Group Limited",
          "certId": "6HA726GFFJ",
          "bundleId": "com.frizzlem.sideinstaller",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.frizzlem.sideinstaller&certID=6HA726GFFJ&name=SideInstaller",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.frizzlem.sideinstaller%26certID%3D6HA726GFFJ%26name%3DSideInstaller",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "sideinstaller",
            "sideinstaller",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber Group Limited via Skibidi Tech."
        },
        {
          "appName": "SideInstaller (Vietnam Electricity)",
          "shortName": "SideInstaller",
          "certName": "Vietnam Electricity",
          "certId": "7P4G33HM5K",
          "bundleId": "com.frizzlem.sideinstaller",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.frizzlem.sideinstaller&certID=7P4G33HM5K&name=SideInstaller",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.frizzlem.sideinstaller%26certID%3D7P4G33HM5K%26name%3DSideInstaller",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "sideinstaller",
            "sideinstaller",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Vietnam Electricity via Skibidi Tech."
        },
        {
          "appName": "SideInstaller (Chengdu Railway Bureau)",
          "shortName": "SideInstaller",
          "certName": "Chengdu Railway Bureau",
          "certId": "A9HAF6NT6S",
          "bundleId": "com.frizzlem.sideinstaller",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.frizzlem.sideinstaller&certID=A9HAF6NT6S&name=SideInstaller",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.frizzlem.sideinstaller%26certID%3DA9HAF6NT6S%26name%3DSideInstaller",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "sideinstaller",
            "sideinstaller",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Chengdu Railway Bureau via Skibidi Tech."
        },
        {
          "appName": "SideInstaller (HSBC Bank plc)",
          "shortName": "SideInstaller",
          "certName": "HSBC Bank plc",
          "certId": "B8BGPMF2XK",
          "bundleId": "com.frizzlem.sideinstaller",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.frizzlem.sideinstaller&certID=B8BGPMF2XK&name=SideInstaller",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.frizzlem.sideinstaller%26certID%3DB8BGPMF2XK%26name%3DSideInstaller",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "sideinstaller",
            "sideinstaller",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with HSBC Bank plc via Skibidi Tech."
        },
        {
          "appName": "SideInstaller (China Telecom Corporation Limited)",
          "shortName": "SideInstaller",
          "certName": "China Telecom Corporation Limited",
          "certId": "JSVM68ZU8Z",
          "bundleId": "com.frizzlem.sideinstaller",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.frizzlem.sideinstaller&certID=JSVM68ZU8Z&name=SideInstaller",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.frizzlem.sideinstaller%26certID%3DJSVM68ZU8Z%26name%3DSideInstaller",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "sideinstaller",
            "sideinstaller",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom Corporation Limited via Skibidi Tech."
        },
        {
          "appName": "SideInstaller (Jiangsu Simcere Pharmaceutical Co.,Ltd)",
          "shortName": "SideInstaller",
          "certName": "Jiangsu Simcere Pharmaceutical Co.,Ltd",
          "certId": "VD7465CKUB",
          "bundleId": "com.frizzlem.sideinstaller",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.frizzlem.sideinstaller&certID=VD7465CKUB&name=SideInstaller",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.frizzlem.sideinstaller%26certID%3DVD7465CKUB%26name%3DSideInstaller",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "sideinstaller",
            "sideinstaller",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere Pharmaceutical Co.,Ltd via Skibidi Tech."
        },
        {
          "appName": "SideInstaller (National Oilwell Varco, Inc.)",
          "shortName": "SideInstaller",
          "certName": "National Oilwell Varco, Inc.",
          "certId": "ZDV8SQG3XZ",
          "bundleId": "com.frizzlem.sideinstaller",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.frizzlem.sideinstaller&certID=ZDV8SQG3XZ&name=SideInstaller",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.frizzlem.sideinstaller%26certID%3DZDV8SQG3XZ%26name%3DSideInstaller",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "sideinstaller",
            "sideinstaller",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with National Oilwell Varco, Inc. via Skibidi Tech."
        },
        {
          "appName": "SideInstaller (VINWASH COMPANY LIMITED)",
          "shortName": "SideInstaller",
          "certName": "VINWASH COMPANY LIMITED",
          "certId": "ZN438TT4S3",
          "bundleId": "com.frizzlem.sideinstaller",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.frizzlem.sideinstaller&certID=ZN438TT4S3&name=SideInstaller",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.frizzlem.sideinstaller%26certID%3DZN438TT4S3%26name%3DSideInstaller",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "sideinstaller",
            "sideinstaller",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with VINWASH COMPANY LIMITED via Skibidi Tech."
        },
        {
          "appName": "SideInstaller (Beihang University)",
          "shortName": "SideInstaller",
          "certName": "Beihang University",
          "certId": "ZXB3TS7QD4",
          "bundleId": "com.frizzlem.sideinstaller",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.frizzlem.sideinstaller&certID=ZXB3TS7QD4&name=SideInstaller",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.frizzlem.sideinstaller%26certID%3DZXB3TS7QD4%26name%3DSideInstaller",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "sideinstaller",
            "sideinstaller",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Beihang University via Skibidi Tech."
        }
      ]
    },
    {
      "id": "skibidi-trollstore",
      "provider": "Skibidi Tech",
      "providerUrl": "https://skibiditech.co/app.html",
      "providerIcon": "./icons/skibiditech.jpg",
      "name": "Skibidi Tech — TrollInstaller X Builds",
      "status": "Signed",
      "apps": [
        {
          "appName": "TrollInstaller X (NAVECO Ltd)",
          "shortName": "TrollInstaller X",
          "certName": "NAVECO Ltd",
          "certId": "2PFVB5K8JL",
          "bundleId": "com.skibidi.TrollInstallerX",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.TrollInstallerX&certID=2PFVB5K8JL&name=TrollInstaller%20X",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.TrollInstallerX%26certID%3D2PFVB5K8JL%26name%3DTrollInstaller%2520X",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "trollstore",
            "trollinstallerx",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with NAVECO Ltd via Skibidi Tech."
        },
        {
          "appName": "TrollInstaller X (Ecolab Inc)",
          "shortName": "TrollInstaller X",
          "certName": "Ecolab Inc",
          "certId": "3YYH3MTSSU",
          "bundleId": "com.skibidi.TrollInstallerX",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.TrollInstallerX&certID=3YYH3MTSSU&name=TrollInstaller%20X",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.TrollInstallerX%26certID%3D3YYH3MTSSU%26name%3DTrollInstaller%2520X",
          "featured": true,
          "badge": "Featured",
          "badgeClass": "badge-signed",
          "tags": [
            "trollstore",
            "trollinstallerx",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Ecolab Inc via Skibidi Tech."
        },
        {
          "appName": "TrollInstaller X (Moving Increasingly Interconnected Technology Co., Ltd)",
          "shortName": "TrollInstaller X",
          "certName": "Moving Increasingly Interconnected Technology Co., Ltd",
          "certId": "58233P998V",
          "bundleId": "com.skibidi.TrollInstallerX",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.TrollInstallerX&certID=58233P998V&name=TrollInstaller%20X",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.TrollInstallerX%26certID%3D58233P998V%26name%3DTrollInstaller%2520X",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "trollstore",
            "trollinstallerx",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly Interconnected Technology Co., Ltd via Skibidi Tech."
        },
        {
          "appName": "TrollInstaller X (Viet Nam Rubber Group Limited)",
          "shortName": "TrollInstaller X",
          "certName": "Viet Nam Rubber Group Limited",
          "certId": "6HA726GFFJ",
          "bundleId": "com.skibidi.TrollInstallerX",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.TrollInstallerX&certID=6HA726GFFJ&name=TrollInstaller%20X",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.TrollInstallerX%26certID%3D6HA726GFFJ%26name%3DTrollInstaller%2520X",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "trollstore",
            "trollinstallerx",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber Group Limited via Skibidi Tech."
        },
        {
          "appName": "TrollInstaller X (Vietnam Electricity)",
          "shortName": "TrollInstaller X",
          "certName": "Vietnam Electricity",
          "certId": "7P4G33HM5K",
          "bundleId": "com.skibidi.TrollInstallerX",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.TrollInstallerX&certID=7P4G33HM5K&name=TrollInstaller%20X",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.TrollInstallerX%26certID%3D7P4G33HM5K%26name%3DTrollInstaller%2520X",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "trollstore",
            "trollinstallerx",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Vietnam Electricity via Skibidi Tech."
        },
        {
          "appName": "TrollInstaller X (Chengdu Railway Bureau)",
          "shortName": "TrollInstaller X",
          "certName": "Chengdu Railway Bureau",
          "certId": "A9HAF6NT6S",
          "bundleId": "com.skibidi.TrollInstallerX",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.TrollInstallerX&certID=A9HAF6NT6S&name=TrollInstaller%20X",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.TrollInstallerX%26certID%3DA9HAF6NT6S%26name%3DTrollInstaller%2520X",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "trollstore",
            "trollinstallerx",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Chengdu Railway Bureau via Skibidi Tech."
        },
        {
          "appName": "TrollInstaller X (HSBC Bank plc)",
          "shortName": "TrollInstaller X",
          "certName": "HSBC Bank plc",
          "certId": "B8BGPMF2XK",
          "bundleId": "com.skibidi.TrollInstallerX",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.TrollInstallerX&certID=B8BGPMF2XK&name=TrollInstaller%20X",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.TrollInstallerX%26certID%3DB8BGPMF2XK%26name%3DTrollInstaller%2520X",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "trollstore",
            "trollinstallerx",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with HSBC Bank plc via Skibidi Tech."
        },
        {
          "appName": "TrollInstaller X (China Telecom Corporation Limited)",
          "shortName": "TrollInstaller X",
          "certName": "China Telecom Corporation Limited",
          "certId": "JSVM68ZU8Z",
          "bundleId": "com.skibidi.TrollInstallerX",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.TrollInstallerX&certID=JSVM68ZU8Z&name=TrollInstaller%20X",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.TrollInstallerX%26certID%3DJSVM68ZU8Z%26name%3DTrollInstaller%2520X",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "trollstore",
            "trollinstallerx",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom Corporation Limited via Skibidi Tech."
        },
        {
          "appName": "TrollInstaller X (Jiangsu Simcere Pharmaceutical Co.,Ltd)",
          "shortName": "TrollInstaller X",
          "certName": "Jiangsu Simcere Pharmaceutical Co.,Ltd",
          "certId": "VD7465CKUB",
          "bundleId": "com.skibidi.TrollInstallerX",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.TrollInstallerX&certID=VD7465CKUB&name=TrollInstaller%20X",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.TrollInstallerX%26certID%3DVD7465CKUB%26name%3DTrollInstaller%2520X",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "trollstore",
            "trollinstallerx",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere Pharmaceutical Co.,Ltd via Skibidi Tech."
        },
        {
          "appName": "TrollInstaller X (National Oilwell Varco, Inc.)",
          "shortName": "TrollInstaller X",
          "certName": "National Oilwell Varco, Inc.",
          "certId": "ZDV8SQG3XZ",
          "bundleId": "com.skibidi.TrollInstallerX",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.TrollInstallerX&certID=ZDV8SQG3XZ&name=TrollInstaller%20X",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.TrollInstallerX%26certID%3DZDV8SQG3XZ%26name%3DTrollInstaller%2520X",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "trollstore",
            "trollinstallerx",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with National Oilwell Varco, Inc. via Skibidi Tech."
        },
        {
          "appName": "TrollInstaller X (VINWASH COMPANY LIMITED)",
          "shortName": "TrollInstaller X",
          "certName": "VINWASH COMPANY LIMITED",
          "certId": "ZN438TT4S3",
          "bundleId": "com.skibidi.TrollInstallerX",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.TrollInstallerX&certID=ZN438TT4S3&name=TrollInstaller%20X",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.TrollInstallerX%26certID%3DZN438TT4S3%26name%3DTrollInstaller%2520X",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "trollstore",
            "trollinstallerx",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with VINWASH COMPANY LIMITED via Skibidi Tech."
        },
        {
          "appName": "TrollInstaller X (Beihang University)",
          "shortName": "TrollInstaller X",
          "certName": "Beihang University",
          "certId": "ZXB3TS7QD4",
          "bundleId": "com.skibidi.TrollInstallerX",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.skibidi.TrollInstallerX&certID=ZXB3TS7QD4&name=TrollInstaller%20X",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.skibidi.TrollInstallerX%26certID%3DZXB3TS7QD4%26name%3DTrollInstaller%2520X",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "trollstore",
            "trollinstallerx",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Beihang University via Skibidi Tech."
        }
      ]
    },
    {
      "id": "skibidi-zeus",
      "provider": "Skibidi Tech",
      "providerUrl": "https://skibiditech.co/app.html",
      "providerIcon": "./icons/skibiditech.jpg",
      "name": "Skibidi Tech — Zeus Builds",
      "status": "Signed",
      "apps": [
        {
          "appName": "Zeus (NAVECO Ltd)",
          "shortName": "Zeus",
          "certName": "NAVECO Ltd",
          "certId": "2PFVB5K8JL",
          "bundleId": "app.reiko.zeus",
          "iconUrl": "./icons/zeus.svg",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=app.reiko.zeus&certID=2PFVB5K8JL&name=Zeus",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dapp.reiko.zeus%26certID%3D2PFVB5K8JL%26name%3DZeus",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "zeus",
            "zeus",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with NAVECO Ltd via Skibidi Tech."
        },
        {
          "appName": "Zeus (Ecolab Inc)",
          "shortName": "Zeus",
          "certName": "Ecolab Inc",
          "certId": "3YYH3MTSSU",
          "bundleId": "app.reiko.zeus",
          "iconUrl": "./icons/zeus.svg",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=app.reiko.zeus&certID=3YYH3MTSSU&name=Zeus",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dapp.reiko.zeus%26certID%3D3YYH3MTSSU%26name%3DZeus",
          "featured": true,
          "badge": "Featured",
          "badgeClass": "badge-signed",
          "tags": [
            "zeus",
            "zeus",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Ecolab Inc via Skibidi Tech."
        },
        {
          "appName": "Zeus (Moving Increasingly Interconnected Technology Co., Ltd)",
          "shortName": "Zeus",
          "certName": "Moving Increasingly Interconnected Technology Co., Ltd",
          "certId": "58233P998V",
          "bundleId": "app.reiko.zeus",
          "iconUrl": "./icons/zeus.svg",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=app.reiko.zeus&certID=58233P998V&name=Zeus",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dapp.reiko.zeus%26certID%3D58233P998V%26name%3DZeus",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "zeus",
            "zeus",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly Interconnected Technology Co., Ltd via Skibidi Tech."
        },
        {
          "appName": "Zeus (Viet Nam Rubber Group Limited)",
          "shortName": "Zeus",
          "certName": "Viet Nam Rubber Group Limited",
          "certId": "6HA726GFFJ",
          "bundleId": "app.reiko.zeus",
          "iconUrl": "./icons/zeus.svg",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=app.reiko.zeus&certID=6HA726GFFJ&name=Zeus",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dapp.reiko.zeus%26certID%3D6HA726GFFJ%26name%3DZeus",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "zeus",
            "zeus",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber Group Limited via Skibidi Tech."
        },
        {
          "appName": "Zeus (Vietnam Electricity)",
          "shortName": "Zeus",
          "certName": "Vietnam Electricity",
          "certId": "7P4G33HM5K",
          "bundleId": "app.reiko.zeus",
          "iconUrl": "./icons/zeus.svg",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=app.reiko.zeus&certID=7P4G33HM5K&name=Zeus",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dapp.reiko.zeus%26certID%3D7P4G33HM5K%26name%3DZeus",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "zeus",
            "zeus",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Vietnam Electricity via Skibidi Tech."
        },
        {
          "appName": "Zeus (Chengdu Railway Bureau)",
          "shortName": "Zeus",
          "certName": "Chengdu Railway Bureau",
          "certId": "A9HAF6NT6S",
          "bundleId": "app.reiko.zeus",
          "iconUrl": "./icons/zeus.svg",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=app.reiko.zeus&certID=A9HAF6NT6S&name=Zeus",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dapp.reiko.zeus%26certID%3DA9HAF6NT6S%26name%3DZeus",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "zeus",
            "zeus",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Chengdu Railway Bureau via Skibidi Tech."
        },
        {
          "appName": "Zeus (HSBC Bank plc)",
          "shortName": "Zeus",
          "certName": "HSBC Bank plc",
          "certId": "B8BGPMF2XK",
          "bundleId": "app.reiko.zeus",
          "iconUrl": "./icons/zeus.svg",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=app.reiko.zeus&certID=B8BGPMF2XK&name=Zeus",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dapp.reiko.zeus%26certID%3DB8BGPMF2XK%26name%3DZeus",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "zeus",
            "zeus",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with HSBC Bank plc via Skibidi Tech."
        },
        {
          "appName": "Zeus (China Telecom Corporation Limited)",
          "shortName": "Zeus",
          "certName": "China Telecom Corporation Limited",
          "certId": "JSVM68ZU8Z",
          "bundleId": "app.reiko.zeus",
          "iconUrl": "./icons/zeus.svg",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=app.reiko.zeus&certID=JSVM68ZU8Z&name=Zeus",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dapp.reiko.zeus%26certID%3DJSVM68ZU8Z%26name%3DZeus",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "zeus",
            "zeus",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom Corporation Limited via Skibidi Tech."
        },
        {
          "appName": "Zeus (Jiangsu Simcere Pharmaceutical Co.,Ltd)",
          "shortName": "Zeus",
          "certName": "Jiangsu Simcere Pharmaceutical Co.,Ltd",
          "certId": "VD7465CKUB",
          "bundleId": "app.reiko.zeus",
          "iconUrl": "./icons/zeus.svg",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=app.reiko.zeus&certID=VD7465CKUB&name=Zeus",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dapp.reiko.zeus%26certID%3DVD7465CKUB%26name%3DZeus",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "zeus",
            "zeus",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere Pharmaceutical Co.,Ltd via Skibidi Tech."
        },
        {
          "appName": "Zeus (National Oilwell Varco, Inc.)",
          "shortName": "Zeus",
          "certName": "National Oilwell Varco, Inc.",
          "certId": "ZDV8SQG3XZ",
          "bundleId": "app.reiko.zeus",
          "iconUrl": "./icons/zeus.svg",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=app.reiko.zeus&certID=ZDV8SQG3XZ&name=Zeus",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dapp.reiko.zeus%26certID%3DZDV8SQG3XZ%26name%3DZeus",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "zeus",
            "zeus",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with National Oilwell Varco, Inc. via Skibidi Tech."
        },
        {
          "appName": "Zeus (VINWASH COMPANY LIMITED)",
          "shortName": "Zeus",
          "certName": "VINWASH COMPANY LIMITED",
          "certId": "ZN438TT4S3",
          "bundleId": "app.reiko.zeus",
          "iconUrl": "./icons/zeus.svg",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=app.reiko.zeus&certID=ZN438TT4S3&name=Zeus",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dapp.reiko.zeus%26certID%3DZN438TT4S3%26name%3DZeus",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "zeus",
            "zeus",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with VINWASH COMPANY LIMITED via Skibidi Tech."
        },
        {
          "appName": "Zeus (Beihang University)",
          "shortName": "Zeus",
          "certName": "Beihang University",
          "certId": "ZXB3TS7QD4",
          "bundleId": "app.reiko.zeus",
          "iconUrl": "./icons/zeus.svg",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=app.reiko.zeus&certID=ZXB3TS7QD4&name=Zeus",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dapp.reiko.zeus%26certID%3DZXB3TS7QD4%26name%3DZeus",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "zeus",
            "zeus",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Beihang University via Skibidi Tech."
        }
      ]
    },
    {
      "id": "skibidi-dopamine",
      "provider": "Skibidi Tech",
      "providerUrl": "https://skibiditech.co/app.html",
      "providerIcon": "./icons/skibiditech.jpg",
      "name": "Skibidi Tech — Dopamine Builds",
      "status": "Signed",
      "apps": [
        {
          "appName": "Dopamine (NAVECO Ltd)",
          "shortName": "Dopamine",
          "certName": "NAVECO Ltd",
          "certId": "2PFVB5K8JL",
          "bundleId": "com.opa334.Dopamine",
          "iconUrl": "./logo.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.opa334.Dopamine&certID=2PFVB5K8JL&name=Dopamine",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.opa334.Dopamine%26certID%3D2PFVB5K8JL%26name%3DDopamine",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "dopamine",
            "dopamine",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with NAVECO Ltd via Skibidi Tech."
        },
        {
          "appName": "Dopamine (Ecolab Inc)",
          "shortName": "Dopamine",
          "certName": "Ecolab Inc",
          "certId": "3YYH3MTSSU",
          "bundleId": "com.opa334.Dopamine",
          "iconUrl": "./logo.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.opa334.Dopamine&certID=3YYH3MTSSU&name=Dopamine",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.opa334.Dopamine%26certID%3D3YYH3MTSSU%26name%3DDopamine",
          "featured": true,
          "badge": "Featured",
          "badgeClass": "badge-signed",
          "tags": [
            "dopamine",
            "dopamine",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Ecolab Inc via Skibidi Tech."
        },
        {
          "appName": "Dopamine (Moving Increasingly Interconnected Technology Co., Ltd)",
          "shortName": "Dopamine",
          "certName": "Moving Increasingly Interconnected Technology Co., Ltd",
          "certId": "58233P998V",
          "bundleId": "com.opa334.Dopamine",
          "iconUrl": "./logo.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.opa334.Dopamine&certID=58233P998V&name=Dopamine",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.opa334.Dopamine%26certID%3D58233P998V%26name%3DDopamine",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "dopamine",
            "dopamine",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly Interconnected Technology Co., Ltd via Skibidi Tech."
        },
        {
          "appName": "Dopamine (Viet Nam Rubber Group Limited)",
          "shortName": "Dopamine",
          "certName": "Viet Nam Rubber Group Limited",
          "certId": "6HA726GFFJ",
          "bundleId": "com.opa334.Dopamine",
          "iconUrl": "./logo.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.opa334.Dopamine&certID=6HA726GFFJ&name=Dopamine",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.opa334.Dopamine%26certID%3D6HA726GFFJ%26name%3DDopamine",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "dopamine",
            "dopamine",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber Group Limited via Skibidi Tech."
        },
        {
          "appName": "Dopamine (Vietnam Electricity)",
          "shortName": "Dopamine",
          "certName": "Vietnam Electricity",
          "certId": "7P4G33HM5K",
          "bundleId": "com.opa334.Dopamine",
          "iconUrl": "./logo.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.opa334.Dopamine&certID=7P4G33HM5K&name=Dopamine",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.opa334.Dopamine%26certID%3D7P4G33HM5K%26name%3DDopamine",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "dopamine",
            "dopamine",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Vietnam Electricity via Skibidi Tech."
        },
        {
          "appName": "Dopamine (Chengdu Railway Bureau)",
          "shortName": "Dopamine",
          "certName": "Chengdu Railway Bureau",
          "certId": "A9HAF6NT6S",
          "bundleId": "com.opa334.Dopamine",
          "iconUrl": "./logo.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.opa334.Dopamine&certID=A9HAF6NT6S&name=Dopamine",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.opa334.Dopamine%26certID%3DA9HAF6NT6S%26name%3DDopamine",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "dopamine",
            "dopamine",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Chengdu Railway Bureau via Skibidi Tech."
        },
        {
          "appName": "Dopamine (HSBC Bank plc)",
          "shortName": "Dopamine",
          "certName": "HSBC Bank plc",
          "certId": "B8BGPMF2XK",
          "bundleId": "com.opa334.Dopamine",
          "iconUrl": "./logo.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.opa334.Dopamine&certID=B8BGPMF2XK&name=Dopamine",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.opa334.Dopamine%26certID%3DB8BGPMF2XK%26name%3DDopamine",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "dopamine",
            "dopamine",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with HSBC Bank plc via Skibidi Tech."
        },
        {
          "appName": "Dopamine (China Telecom Corporation Limited)",
          "shortName": "Dopamine",
          "certName": "China Telecom Corporation Limited",
          "certId": "JSVM68ZU8Z",
          "bundleId": "com.opa334.Dopamine",
          "iconUrl": "./logo.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.opa334.Dopamine&certID=JSVM68ZU8Z&name=Dopamine",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.opa334.Dopamine%26certID%3DJSVM68ZU8Z%26name%3DDopamine",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "dopamine",
            "dopamine",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom Corporation Limited via Skibidi Tech."
        },
        {
          "appName": "Dopamine (Jiangsu Simcere Pharmaceutical Co.,Ltd)",
          "shortName": "Dopamine",
          "certName": "Jiangsu Simcere Pharmaceutical Co.,Ltd",
          "certId": "VD7465CKUB",
          "bundleId": "com.opa334.Dopamine",
          "iconUrl": "./logo.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.opa334.Dopamine&certID=VD7465CKUB&name=Dopamine",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.opa334.Dopamine%26certID%3DVD7465CKUB%26name%3DDopamine",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "dopamine",
            "dopamine",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere Pharmaceutical Co.,Ltd via Skibidi Tech."
        },
        {
          "appName": "Dopamine (National Oilwell Varco, Inc.)",
          "shortName": "Dopamine",
          "certName": "National Oilwell Varco, Inc.",
          "certId": "ZDV8SQG3XZ",
          "bundleId": "com.opa334.Dopamine",
          "iconUrl": "./logo.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.opa334.Dopamine&certID=ZDV8SQG3XZ&name=Dopamine",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.opa334.Dopamine%26certID%3DZDV8SQG3XZ%26name%3DDopamine",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "dopamine",
            "dopamine",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with National Oilwell Varco, Inc. via Skibidi Tech."
        },
        {
          "appName": "Dopamine (VINWASH COMPANY LIMITED)",
          "shortName": "Dopamine",
          "certName": "VINWASH COMPANY LIMITED",
          "certId": "ZN438TT4S3",
          "bundleId": "com.opa334.Dopamine",
          "iconUrl": "./logo.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.opa334.Dopamine&certID=ZN438TT4S3&name=Dopamine",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.opa334.Dopamine%26certID%3DZN438TT4S3%26name%3DDopamine",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "dopamine",
            "dopamine",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with VINWASH COMPANY LIMITED via Skibidi Tech."
        },
        {
          "appName": "Dopamine (Beihang University)",
          "shortName": "Dopamine",
          "certName": "Beihang University",
          "certId": "ZXB3TS7QD4",
          "bundleId": "com.opa334.Dopamine",
          "iconUrl": "./logo.png",
          "plistUrl": "https://skibiditech.co/manifest.php?bid=com.opa334.Dopamine&certID=ZXB3TS7QD4&name=Dopamine",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fskibiditech.co%2Fmanifest.php%3Fbid%3Dcom.opa334.Dopamine%26certID%3DZXB3TS7QD4%26name%3DDopamine",
          "featured": false,
          "badge": "Direct OTA",
          "badgeClass": "badge-permasign",
          "tags": [
            "dopamine",
            "dopamine",
            "skibidi",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Beihang University via Skibidi Tech."
        }
      ]
    },
    {
      "id": "khoindvn-com",
      "provider": "Khoindvn (.com)",
      "providerUrl": "https://khoindvn.com/",
      "providerIcon": "./icons/khoindvn.webp",
      "name": "Khoindvn.com — ESign & KSign Direct Installers",
      "status": "Signed",
      "apps": [
        {
          "appName": "ESign (Ecolab Inc)",
          "shortName": "ESign",
          "certName": "Ecolab Inc",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/d664e393bdaaec709c035d1c32e72b40.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Fd664e393bdaaec709c035d1c32e72b40.plist",
          "featured": true,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Ecolab Inc enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (Chengdu Railway Bureau)",
          "shortName": "ESign",
          "certName": "Chengdu Railway Bureau",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/a95908c4e705af7ae199b94696a068b4.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Fa95908c4e705af7ae199b94696a068b4.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Chengdu Railway Bureau enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (Viet Nam Rubber)",
          "shortName": "ESign",
          "certName": "Viet Nam Rubber",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/1479de6d410bc6386817d0c34bddd00c.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F1479de6d410bc6386817d0c34bddd00c.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign Viet Nam Rubber V1",
          "shortName": "ESign Viet Nam Rubber V1",
          "certName": "Viet Nam Rubber V1",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/52324db02dc5411a3c07e486f77807d7.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F52324db02dc5411a3c07e486f77807d7.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber V1 enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign Viet Nam Rubber V2",
          "shortName": "ESign Viet Nam Rubber V2",
          "certName": "Viet Nam Rubber V2",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/6d62fac9327103698c0befc300f831c9.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F6d62fac9327103698c0befc300f831c9.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber V2 enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (RAKUTEN)",
          "shortName": "ESign",
          "certName": "RAKUTEN",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/e08bb09e777817e3c8466fa98fa4fd5d.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Fe08bb09e777817e3c8466fa98fa4fd5d.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with RAKUTEN enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (Vietnam Electricity)",
          "shortName": "ESign",
          "certName": "Vietnam Electricity",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/8e675b5129524ee41b2c81ba12488449.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F8e675b5129524ee41b2c81ba12488449.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Vietnam Electricity enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (Beihang University)",
          "shortName": "ESign",
          "certName": "Beihang University",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/acba6716f435dda6a549103e77809067.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Facba6716f435dda6a549103e77809067.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Beihang University enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (VINWASH)",
          "shortName": "ESign",
          "certName": "VINWASH",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/34019ecc9d8ffe5612a4bc8ad43009b2.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F34019ecc9d8ffe5612a4bc8ad43009b2.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with VINWASH enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (HSBC Bank)",
          "shortName": "ESign",
          "certName": "HSBC Bank",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/9373dfcde4e01fa6ee755440cd48912b.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F9373dfcde4e01fa6ee755440cd48912b.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with HSBC Bank enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (Jiangsu Simcere)",
          "shortName": "ESign",
          "certName": "Jiangsu Simcere",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/f5bca1cd0d3f0ee8f2428ded83f40140.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Ff5bca1cd0d3f0ee8f2428ded83f40140.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign Jiangsu Simcere V1",
          "shortName": "ESign Jiangsu Simcere V1",
          "certName": "Jiangsu Simcere V1",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/39207cad92669a130bd1d97895b9d92a.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F39207cad92669a130bd1d97895b9d92a.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere V1 enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (Moving Increasingly)",
          "shortName": "ESign",
          "certName": "Moving Increasingly",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/514cc368324bd159dcd0e5d5e4135677.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F514cc368324bd159dcd0e5d5e4135677.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign Moving Increasingly V1",
          "shortName": "ESign Moving Increasingly V1",
          "certName": "Moving Increasingly V1",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/b206f4b57649dfb8a28b9fb648f47730.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Fb206f4b57649dfb8a28b9fb648f47730.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly V1 enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (China Telecom)",
          "shortName": "ESign",
          "certName": "China Telecom",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/52b9aaf8563dddaf4e7c139ba99eac77.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F52b9aaf8563dddaf4e7c139ba99eac77.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign China Telecom V1",
          "shortName": "ESign China Telecom V1",
          "certName": "China Telecom V1",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/e4c9f601a4b95c3fd4c7dacadf532da9.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Fe4c9f601a4b95c3fd4c7dacadf532da9.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom V1 enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (Qingdao Rural)",
          "shortName": "ESign",
          "certName": "Qingdao Rural",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/578d67bc2f626c1c2898c4d2841fd285.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F578d67bc2f626c1c2898c4d2841fd285.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Qingdao Rural enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (National Oilwell)",
          "shortName": "ESign",
          "certName": "National Oilwell",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/64b9a8e05fb79b28a08e5e9c0e6b9922.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F64b9a8e05fb79b28a08e5e9c0e6b9922.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with National Oilwell enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign (PowerChina)",
          "shortName": "ESign",
          "certName": "PowerChina",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/798a19c4db93bdbe00308721dd706dcb.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F798a19c4db93bdbe00308721dd706dcb.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with PowerChina enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "ESign PowerChina V1",
          "shortName": "ESign PowerChina V1",
          "certName": "PowerChina V1",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://khoindvnios.com/plists/7ad4ab3b61b48eaf77b9cfe9c49e364f.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F7ad4ab3b61b48eaf77b9cfe9c49e364f.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with PowerChina V1 enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (Ecolab Inc)",
          "shortName": "KSign",
          "certName": "Ecolab Inc",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/41a3990bc8e0fc47862de25ebcee8fba.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F41a3990bc8e0fc47862de25ebcee8fba.plist",
          "featured": true,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Ecolab Inc enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (Chengdu Railway)",
          "shortName": "KSign",
          "certName": "Chengdu Railway",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/4eb3d46f7ed4b11f182ca2b19f185a52.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F4eb3d46f7ed4b11f182ca2b19f185a52.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Chengdu Railway enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (Viet Nam Rubber)",
          "shortName": "KSign",
          "certName": "Viet Nam Rubber",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/5092b2a47b431b4683bb3bf0527684bc.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F5092b2a47b431b4683bb3bf0527684bc.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign Viet Nam Rubber V1",
          "shortName": "KSign Viet Nam Rubber V1",
          "certName": "Viet Nam Rubber V1",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/0132e1e628ca5a7736fa554a65a340cf.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F0132e1e628ca5a7736fa554a65a340cf.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber V1 enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign Viet Nam Rubber V2",
          "shortName": "KSign Viet Nam Rubber V2",
          "certName": "Viet Nam Rubber V2",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/720412b8b83e282a9208ec476d23394f.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F720412b8b83e282a9208ec476d23394f.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber V2 enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (RAKUTEN)",
          "shortName": "KSign",
          "certName": "RAKUTEN",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/213b7458cc6cc9c0199521e738641e7e.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F213b7458cc6cc9c0199521e738641e7e.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with RAKUTEN enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (Vietnam Electricity)",
          "shortName": "KSign",
          "certName": "Vietnam Electricity",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/66a8170f1754cee6d0adffeb35ea0f02.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F66a8170f1754cee6d0adffeb35ea0f02.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Vietnam Electricity enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (Beihang University)",
          "shortName": "KSign",
          "certName": "Beihang University",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/bac2e82cf08bbf5cf357affe5fb7d23d.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Fbac2e82cf08bbf5cf357affe5fb7d23d.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Beihang University enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (VINWASH)",
          "shortName": "KSign",
          "certName": "VINWASH",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/bb25c2cf29a0503695fcb226354a05bf.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Fbb25c2cf29a0503695fcb226354a05bf.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with VINWASH enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (HSBC Bank)",
          "shortName": "KSign",
          "certName": "HSBC Bank",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/647274c9813562b602dc2dd7fd22cea9.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F647274c9813562b602dc2dd7fd22cea9.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with HSBC Bank enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (Jiangsu Simcere)",
          "shortName": "KSign",
          "certName": "Jiangsu Simcere",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/c5518fc88ea406460132b488e7a4e95b.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Fc5518fc88ea406460132b488e7a4e95b.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign Jiangsu Simcere V1",
          "shortName": "KSign Jiangsu Simcere V1",
          "certName": "Jiangsu Simcere V1",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/db2e409098c1129f6b58dfc7e7df52aa.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Fdb2e409098c1129f6b58dfc7e7df52aa.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere V1 enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (Moving Increasingly)",
          "shortName": "KSign",
          "certName": "Moving Increasingly",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/e947ec47dc0bb1fe0fdbda7e1280f05f.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Fe947ec47dc0bb1fe0fdbda7e1280f05f.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign Moving Increasingly V1",
          "shortName": "KSign Moving Increasingly V1",
          "certName": "Moving Increasingly V1",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/d0f5923bd8c1dcca92f42ad5f6b32278.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Fd0f5923bd8c1dcca92f42ad5f6b32278.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly V1 enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (China Telecom)",
          "shortName": "KSign",
          "certName": "China Telecom",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/77edb7395dc1a718102592fe19a0d6a8.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F77edb7395dc1a718102592fe19a0d6a8.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign China Telecom V1",
          "shortName": "KSign China Telecom V1",
          "certName": "China Telecom V1",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/023267a5066e84e0af3271ff4addea22.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F023267a5066e84e0af3271ff4addea22.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom V1 enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (Qingdao Rural)",
          "shortName": "KSign",
          "certName": "Qingdao Rural",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/e661bf7de62c61944a63e70eab7470f5.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Fe661bf7de62c61944a63e70eab7470f5.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Qingdao Rural enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (National Oilwell)",
          "shortName": "KSign",
          "certName": "National Oilwell",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/f06929bd11a089cd03565666a4a58f7e.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2Ff06929bd11a089cd03565666a4a58f7e.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with National Oilwell enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign (PowerChina)",
          "shortName": "KSign",
          "certName": "PowerChina",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/21ce900da6d0f0d8a9bfbefd4998b358.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F21ce900da6d0f0d8a9bfbefd4998b358.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with PowerChina enterprise certificate (khoindvn.com)."
        },
        {
          "appName": "KSign PowerChina V1",
          "shortName": "KSign PowerChina V1",
          "certName": "PowerChina V1",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://khoindvnios.com/plists/726053b84bc5aa96a897d3567f2d9b82.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fkhoindvnios.com%2Fplists%2F726053b84bc5aa96a897d3567f2d9b82.plist",
          "featured": false,
          "badge": "Khoindvn.com",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with PowerChina V1 enterprise certificate (khoindvn.com)."
        }
      ]
    },
    {
      "id": "khoindvn-iovn",
      "provider": "Khoindvn (.io.vn)",
      "providerUrl": "https://khoindvn.io.vn/",
      "providerIcon": "./icons/khoindvn.webp",
      "name": "Khoindvn.io.vn — ESign & KSign Mirror Installers",
      "status": "Signed",
      "apps": [
        {
          "appName": "KSign (Ecolab)",
          "shortName": "KSign",
          "certName": "Ecolab",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/nnoefppgekbp.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/nnoefppgekbp.plist",
          "featured": true,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Ecolab enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign (Chengdu Railway)",
          "shortName": "KSign",
          "certName": "Chengdu Railway",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/eamhadkndigc.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/eamhadkndigc.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Chengdu Railway enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign (Viet Nam Rubber)",
          "shortName": "KSign",
          "certName": "Viet Nam Rubber",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/idjbbheelkpp.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/idjbbheelkpp.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign Viet Nam Rubber V1",
          "shortName": "KSign Viet Nam Rubber V1",
          "certName": "Viet Nam Rubber",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/gachcmkbfgpi.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/gachcmkbfgpi.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign Viet Nam Rubber V2",
          "shortName": "KSign Viet Nam Rubber V2",
          "certName": "Viet Nam Rubber",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/kjbmlohbihbi.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/kjbmlohbihbi.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign (RAKUTEN)",
          "shortName": "KSign",
          "certName": "RAKUTEN",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/dphpgblmlojd.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/dphpgblmlojd.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with RAKUTEN enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign (Vietnam Electricity)",
          "shortName": "KSign",
          "certName": "Vietnam Electricity",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/geadoiiloimh.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/geadoiiloimh.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Vietnam Electricity enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign (Beihang University)",
          "shortName": "KSign",
          "certName": "Beihang University",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/gdkhlfchmfof.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/gdkhlfchmfof.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Beihang University enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign (VINWASH)",
          "shortName": "KSign",
          "certName": "VINWASH",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/gmkhipcnkilk.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/gmkhipcnkilk.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with VINWASH enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign (HSBC Bank)",
          "shortName": "KSign",
          "certName": "HSBC Bank",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/pbemcddlcpho.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/pbemcddlcpho.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with HSBC Bank enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign (Jiangsu Simcere)",
          "shortName": "KSign",
          "certName": "Jiangsu Simcere",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/mlieeiadepah.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/mlieeiadepah.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign Jiangsu Simcere V1",
          "shortName": "KSign Jiangsu Simcere V1",
          "certName": "Jiangsu Simcere",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/lodjpjcljdpi.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/lodjpjcljdpi.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign (Moving Increasingly)",
          "shortName": "KSign",
          "certName": "Moving Increasingly",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/imppbfhicihh.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/imppbfhicihh.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign Moving Increasingly V1",
          "shortName": "KSign Moving Increasingly V1",
          "certName": "Moving Increasingly",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/cmedecbjfimo.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/cmedecbjfimo.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign (China Telecom)",
          "shortName": "KSign",
          "certName": "China Telecom",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/phcfgoaomgja.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/phcfgoaomgja.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign China Telecom V1",
          "shortName": "KSign China Telecom V1",
          "certName": "China Telecom",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/aomjaecngfnl.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/aomjaecngfnl.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "KSign (National Oilwell)",
          "shortName": "KSign",
          "certName": "National Oilwell",
          "iconUrl": "./icons/ksign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/mhgbkhplggio.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/mhgbkhplggio.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "ksign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with National Oilwell enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign (Ecolab)",
          "shortName": "ESign",
          "certName": "Ecolab",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/pbdioomecpke.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/pbdioomecpke.plist",
          "featured": true,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Ecolab enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign (Chengdu Railway)",
          "shortName": "ESign",
          "certName": "Chengdu Railway",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/mokcjhppidkm.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/mokcjhppidkm.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Chengdu Railway enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign (Viet Nam Rubber)",
          "shortName": "ESign",
          "certName": "Viet Nam Rubber",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/dgaefbobaeop.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/dgaefbobaeop.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign Viet Nam Rubber V1",
          "shortName": "ESign Viet Nam Rubber V1",
          "certName": "Viet Nam Rubber",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/jajfejcpifon.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/jajfejcpifon.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign Viet Nam Rubber V2",
          "shortName": "ESign Viet Nam Rubber V2",
          "certName": "Viet Nam Rubber",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/ifaidfcbmgna.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/ifaidfcbmgna.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Viet Nam Rubber enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign (RAKUTEN)",
          "shortName": "ESign",
          "certName": "RAKUTEN",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/gcocahddcinl.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/gcocahddcinl.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with RAKUTEN enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign (Vietnam Electricity)",
          "shortName": "ESign",
          "certName": "Vietnam Electricity",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/fnenfnfigggm.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/fnenfnfigggm.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Vietnam Electricity enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign (Beihang University)",
          "shortName": "ESign",
          "certName": "Beihang University",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/kagnpjhmkmjp.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/kagnpjhmkmjp.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Beihang University enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign (VINWASH)",
          "shortName": "ESign",
          "certName": "VINWASH",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/kjjcnffojofo.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/kjjcnffojofo.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with VINWASH enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign (HSBC Bank)",
          "shortName": "ESign",
          "certName": "HSBC Bank",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/idcpodehdgbm.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/idcpodehdgbm.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with HSBC Bank enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign (Jiangsu Simcere)",
          "shortName": "ESign",
          "certName": "Jiangsu Simcere",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/namafilokpoh.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/namafilokpoh.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign Jiangsu Simcere V1",
          "shortName": "ESign Jiangsu Simcere V1",
          "certName": "Jiangsu Simcere",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/jgkbnpmnlaed.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/jgkbnpmnlaed.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Jiangsu Simcere enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign (Moving Increasingly)",
          "shortName": "ESign",
          "certName": "Moving Increasingly",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/dgjfclelmbbj.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/dgjfclelmbbj.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign Moving Increasingly V1",
          "shortName": "ESign Moving Increasingly V1",
          "certName": "Moving Increasingly",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/kpcbaajmkbon.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/kpcbaajmkbon.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with Moving Increasingly enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign (China Telecom)",
          "shortName": "ESign",
          "certName": "China Telecom",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/pghpdpcgblmp.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/pghpdpcgblmp.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign China Telecom V1",
          "shortName": "ESign China Telecom V1",
          "certName": "China Telecom",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/bhpiamjijnip.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/bhpiamjijnip.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with China Telecom enterprise certificate (khoindvn.io.vn)."
        },
        {
          "appName": "ESign (National Oilwell)",
          "shortName": "ESign",
          "certName": "National Oilwell",
          "iconUrl": "./icons/esign.png",
          "plistUrl": "https://website.khoindvn.io.vn/plists/kfccjimokhko.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https://website.khoindvn.io.vn/plists/kfccjimokhko.plist",
          "featured": false,
          "badge": "Khoindvn.io.vn",
          "badgeClass": "badge-signed",
          "tags": [
            "esign",
            "khoindvn",
            "iossigning",
            "ipasigner",
            "sideloading"
          ],
          "description": "Signed with National Oilwell enterprise certificate (khoindvn.io.vn)."
        }
      ]
    },
    {
      "id": "applejr-direct",
      "provider": "AppleJr",
      "providerUrl": "https://applejr.net/",
      "providerIcon": "./icons/applejr.jpg",
      "name": "AppleJr.net — Sideloading & Jailbreak Direct Installers",
      "status": "Signed",
      "apps": [
        {
          "appName": "AppleJr Featured App",
          "shortName": "AppleJr Featured App",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://applejr.net/post/3105.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2F3105.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "applejrfeaturedapp"
          ],
          "description": "Direct OTA Installer via AppleJr"
        },
        {
          "appName": "AltLoad",
          "shortName": "AltLoad",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./icons/altstore.png",
          "plistUrl": "https://applejr.net/post/altload.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Faltload.plist",
          "featured": true,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "altload"
          ],
          "description": "Enterprise IPA Installer & Sideload Utility"
        },
        {
          "appName": "Chimera",
          "shortName": "Chimera",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://applejr.net/post/chimera.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Fchimera.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "chimera"
          ],
          "description": "Jailbreak for iOS 12.0 - 12.5.7"
        },
        {
          "appName": "Dopamine Roothide",
          "shortName": "Dopamine Roothide",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://applejr.net/post/dopamine-roothide.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Fdopamine-roothide.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "dopamineroothide"
          ],
          "description": "Roothide Jailbreak Variant for iOS 15 - 16.6.1"
        },
        {
          "appName": "Dopamine 2",
          "shortName": "Dopamine 2",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://applejr.net/post/dopamine2.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Fdopamine2.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "dopamine2"
          ],
          "description": "Rootless Jailbreak for iOS 15.0 - 16.6.1"
        },
        {
          "appName": "Filza File Manager",
          "shortName": "Filza File Manager",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://applejr.net/post/filza.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Ffilza.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "filzafilemanager"
          ],
          "description": "Root/Jailed File Manager for iOS"
        },
        {
          "appName": "Freya",
          "shortName": "Freya",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://applejr.net/post/freya.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Ffreya.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "freya"
          ],
          "description": "Jailbreak for iOS 11.0 - 12.5.7"
        },
        {
          "appName": "Fugu15 Max",
          "shortName": "Fugu15 Max",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://applejr.net/post/fugu15.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Ffugu15.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "fugu15max"
          ],
          "description": "Semi-Untethered Jailbreak for iOS 15.0 - 15.4.1"
        },
        {
          "appName": "Shadowrocket",
          "shortName": "Shadowrocket",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://applejr.net/post/shadowrocket.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Fshadowrocket.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "shadowrocket"
          ],
          "description": "Rule-based Network & Proxy Utility"
        },
        {
          "appName": "SideInstaller",
          "shortName": "SideInstaller",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./icons/sideinstaller.png",
          "plistUrl": "https://applejr.net/post/sideinstallers.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Fsideinstallers.plist",
          "featured": true,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "sideinstaller"
          ],
          "description": "On-device IPA Installer via AppleJr"
        },
        {
          "appName": "Taurine",
          "shortName": "Taurine",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://applejr.net/post/taurine.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Ftaurine.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "taurine"
          ],
          "description": "Jailbreak for iOS 14.0 - 14.8.1"
        },
        {
          "appName": "TrollInstaller X",
          "shortName": "TrollInstaller X",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./icons/trollstore.png",
          "plistUrl": "https://applejr.net/post/trollinstallerx.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Ftrollinstallerx.plist",
          "featured": true,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "trollinstallerx"
          ],
          "description": "Universal TrollStore Installer (iOS 14.0 - 16.6.1)"
        },
        {
          "appName": "unc0ver",
          "shortName": "unc0ver",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://applejr.net/post/unc0ver.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Func0ver.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "unc0ver"
          ],
          "description": "Jailbreak for iOS 11.0 - 14.8"
        },
        {
          "appName": "XinaA15",
          "shortName": "XinaA15",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://applejr.net/post/xina15.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fapplejr.net%2Fpost%2Fxina15.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "xinaa15"
          ],
          "description": "Rootless Jailbreak for A12-A15 iOS 15.0 - 15.1.1"
        },
        {
          "appName": "i413u7 Package",
          "shortName": "i413u7 Package",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://dl.ipas.cc/plists/i413u7.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fdl.ipas.cc%2Fplists%2Fi413u7.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "i413u7package"
          ],
          "description": "Direct OTA Installer via AppleJr"
        },
        {
          "appName": "Delta Executor",
          "shortName": "Delta Executor",
          "certName": "AppleJr Active Cert",
          "iconUrl": "./logo.png",
          "plistUrl": "https://delta.bz/manifest.plist",
          "itmsUrl": "itms-services://?action=download-manifest&url=https%3A%2F%2Fdelta.bz%2Fmanifest.plist",
          "featured": false,
          "badge": "AppleJr",
          "badgeClass": "badge-permasign",
          "tags": [
            "applejr",
            "sideloading",
            "nojailbreak",
            "deltaexecutor"
          ],
          "description": "Direct OTA Install via Delta (delta.bz)"
        }
      ]
    }
  ],
  "certPackages": [
    {
      "fileName": "Aramco Services Company.zip",
      "name": "Aramco Services Company",
      "teamId": "4TDEWHFV5T",
      "source": "AppleJr",
      "password": "applejr.net",
      "expirationDate": "2026-09-24",
      "status": "Expiring / 2026",
      "downloadUrl": "./certs/applejr/Aramco Services Company.zip",
      "upstreamUrl": "https://github.com/isolutionchannel/youtube/raw/refs/heads/main/Aramco%20Services%20Company.zip"
    },
    {
      "fileName": "CentralPower.zip",
      "name": "CENTRAL POWER INFORMATION TECHNOLOGY COMPANY - CENTRAL POWER CORPORATION",
      "teamId": "YG9TA4H7B7",
      "source": "AppleJr",
      "password": "jalanjalan",
      "expirationDate": "2026-11-03",
      "status": "Expiring / 2026",
      "downloadUrl": "./certs/applejr/CentralPower.zip",
      "upstreamUrl": "https://github.com/royilkom-alt/AppleJr/raw/refs/heads/main/CentralPower.zip"
    },
    {
      "fileName": "China Telecom Corporation Limited.zip",
      "name": "China Telecom Corporation Limited",
      "teamId": "JSVM68ZU8Z",
      "source": "AppleJr",
      "password": "applejr.net",
      "expirationDate": "2027-04-23",
      "status": "Active",
      "downloadUrl": "./certs/applejr/China Telecom Corporation Limited.zip",
      "upstreamUrl": "https://github.com/royilkom-alt/AppleJr/raw/refs/heads/main/China%20Telecom%20Corporation%20Limited.zip"
    },
    {
      "fileName": "HSBC Bank.zip",
      "name": "HSBC Bank plc",
      "teamId": "B8BGPMF2XK",
      "source": "AppleJr",
      "password": "Mantappu",
      "expirationDate": "2027-05-04",
      "status": "Active",
      "downloadUrl": "./certs/applejr/HSBC Bank.zip",
      "upstreamUrl": "https://github.com/royilkom-alt/AppleJr/raw/refs/heads/main/HSBC%20Bank.zip"
    },
    {
      "fileName": "Jiangsu Simcere.zip",
      "name": "Jiangsu Simcere Pharmaceutical Co.,Ltd",
      "teamId": "VD7465CKUB",
      "source": "AppleJr",
      "password": "applejr.net",
      "expirationDate": "2027-06-23",
      "status": "Active",
      "downloadUrl": "./certs/applejr/Jiangsu Simcere.zip",
      "upstreamUrl": "https://github.com/royilkom-alt/AppleJr/raw/refs/heads/main/Jiangsu%20Simcere.zip"
    },
    {
      "fileName": "Moving.zip",
      "name": "Moving Increasingly Interconnected Technology Co., Ltd",
      "teamId": "58233P998V",
      "source": "AppleJr",
      "password": "applejr.net",
      "expirationDate": "2027-06-13",
      "status": "Active",
      "downloadUrl": "./certs/applejr/Moving.zip",
      "upstreamUrl": "https://github.com/royilkom-alt/AppleJr/raw/refs/heads/main/Moving.zip"
    },
    {
      "fileName": "Postal.zip",
      "name": "Luoyang Postal Administration",
      "teamId": "9P3YX2ZSF5",
      "source": "AppleJr",
      "password": "applejr.net",
      "expirationDate": "2026-08-10",
      "status": "Expiring / 2026",
      "downloadUrl": "./certs/applejr/Postal.zip",
      "upstreamUrl": "https://github.com/royilkom-alt/AppleJr/raw/refs/heads/main/Postal.zip"
    },
    {
      "fileName": "RAKUTEN SECURITIES,INC.zip",
      "name": "RAKUTEN SECURITIES,INC.",
      "teamId": "HWK767YYMF",
      "source": "AppleJr",
      "password": "Applejr.net",
      "expirationDate": "2026-11-05",
      "status": "Expiring / 2026",
      "downloadUrl": "./certs/applejr/RAKUTEN SECURITIES,INC.zip",
      "upstreamUrl": "https://github.com/royilkom-alt/AppleJr/raw/refs/heads/main/RAKUTEN%20SECURITIES,INC.zip"
    },
    {
      "fileName": "Rural.zip",
      "name": "Qingdao Rural Commercial Bank Co., Ltd",
      "teamId": "N3WP93Z7CM",
      "source": "AppleJr",
      "password": "applejr.net",
      "expirationDate": "2026-11-15",
      "status": "Expiring / 2026",
      "downloadUrl": "./certs/applejr/Rural.zip",
      "upstreamUrl": "https://github.com/royilkom-alt/AppleJr/raw/refs/heads/main/Rural.zip"
    },
    {
      "fileName": "VietRubber.zip",
      "name": "Viet Nam Rubber Group Limited",
      "teamId": "6HA726GFFJ",
      "source": "AppleJr",
      "password": "applejr.net",
      "expirationDate": "2026-10-16",
      "status": "Expiring / 2026",
      "downloadUrl": "./certs/applejr/VietRubber.zip",
      "upstreamUrl": "https://github.com/royilkom-alt/AppleJr/raw/refs/heads/main/VietRubber.zip"
    },
    {
      "fileName": "XL.zip",
      "name": "XL AXIATA, PT TBK",
      "teamId": "Q6SJUT5K5D",
      "source": "AppleJr",
      "password": "applejr.net",
      "expirationDate": "2027-02-19",
      "status": "Active",
      "downloadUrl": "./certs/applejr/XL.zip",
      "upstreamUrl": "https://github.com/royilkom-alt/AppleJr/raw/refs/heads/main/XL.zip"
    },
    {
      "fileName": "Xibei.zip",
      "name": "Beijing Xibei Longzhimeng Restaurant Management Co., Ltd.",
      "teamId": "Z286AC23Y2",
      "source": "AppleJr",
      "password": "applejr.net",
      "expirationDate": "2026-08-13",
      "status": "Expiring / 2026",
      "downloadUrl": "./certs/applejr/Xibei.zip",
      "upstreamUrl": "https://github.com/royilkom-alt/AppleJr/raw/refs/heads/main/Xibei.zip"
    },
    {
      "fileName": "vietnam.zip",
      "name": "VIETNAM AIRLINES JSC",
      "teamId": "H663873Z9V",
      "source": "AppleJr",
      "password": "applejr.net",
      "expirationDate": "2026-08-08",
      "status": "Expiring / 2026",
      "downloadUrl": "./certs/applejr/vietnam.zip",
      "upstreamUrl": "https://github.com/royilkom-alt/AppleJr/raw/refs/heads/main/vietnam.zip"
    },
    {
      "fileName": "ChinaAcademy.zip",
      "name": "China Academy of Railway Sciences",
      "teamId": "582WZMYB2P",
      "source": "OSign",
      "password": "osign",
      "expirationDate": "2026-11-11",
      "status": "Expiring / 2026",
      "downloadUrl": "./certs/osign/ChinaAcademy.zip",
      "upstreamUrl": ""
    },
    {
      "fileName": "ChinaTelecomCorporation.zip",
      "name": "China Telecom Corporation Limited",
      "teamId": "JSVM68ZU8Z",
      "source": "OSign",
      "password": "osign",
      "expirationDate": "2027-04-23",
      "status": "Active",
      "downloadUrl": "./certs/osign/ChinaTelecomCorporation.zip",
      "upstreamUrl": ""
    },
    {
      "fileName": "ForevermarkMarketing.zip",
      "name": "Forevermark  Marketing(Shanghai ) Limited",
      "teamId": "4RKRDL6JSQ",
      "source": "OSign",
      "password": "osign",
      "expirationDate": "2026-11-06",
      "status": "Expiring / 2026",
      "downloadUrl": "./certs/osign/ForevermarkMarketing.zip",
      "upstreamUrl": ""
    },
    {
      "fileName": "NationalOilwell.zip",
      "name": "National Oilwell Varco, Inc.",
      "teamId": "ZDV8SQG3XZ",
      "source": "OSign",
      "password": "osign",
      "expirationDate": "2027-01-26",
      "status": "Active",
      "downloadUrl": "./certs/osign/NationalOilwell.zip",
      "upstreamUrl": ""
    },
    {
      "fileName": "PowerChina.zip",
      "name": "PowerChina International Group Limited",
      "teamId": "4V5B5R682D",
      "source": "OSign",
      "password": "osign",
      "expirationDate": "2026-10-22",
      "status": "Expiring / 2026",
      "downloadUrl": "./certs/osign/PowerChina.zip",
      "upstreamUrl": ""
    },
    {
      "fileName": "QingdaoRural.zip",
      "name": "Qingdao Rural Commercial Bank Co., Ltd",
      "teamId": "N3WP93Z7CM",
      "source": "OSign",
      "password": "osign",
      "expirationDate": "2026-11-15",
      "status": "Expiring / 2026",
      "downloadUrl": "./certs/osign/QingdaoRural.zip",
      "upstreamUrl": ""
    },
    {
      "fileName": "XL_AXIATA.zip",
      "name": "XL AXIATA, PT TBK",
      "teamId": "Q6SJUT5K5D",
      "source": "OSign",
      "password": "osign",
      "expirationDate": "2027-02-19",
      "status": "Active",
      "downloadUrl": "./certs/osign/XL_AXIATA.zip",
      "upstreamUrl": ""
    },
    {
      "fileName": "ANBANG INSURANCE LTD.zip",
      "name": "ANBANG INSURANCE LTD.",
      "teamId": "H5SM6ZV38F",
      "source": "Nhut GG",
      "password": "1",
      "expirationDate": "2024-02-20",
      "status": "Legacy (2024)",
      "downloadUrl": "./certs/nhutgg/ANBANG INSURANCE LTD.zip",
      "upstreamUrl": ""
    },
    {
      "fileName": "AVIATION INFORMATION AND TELECOMMUNICATIONS JSC.zip",
      "name": "AVIATION INFORMATION AND TELECOMMUNICATIONS JSC",
      "teamId": "4FC34VH6K5",
      "source": "Nhut GG",
      "password": "1",
      "expirationDate": "2024-09-10",
      "status": "Legacy (2024)",
      "downloadUrl": "./certs/nhutgg/AVIATION INFORMATION AND TELECOMMUNICATIONS JSC.zip",
      "upstreamUrl": ""
    },
    {
      "fileName": "China_Continent_Property_&_Casualty_Insurance_Company_Ltd_.zip",
      "name": "China Continent Property & Casualty Insurance Company Ltd.",
      "teamId": "4UQW3F89X2",
      "source": "Nhut GG",
      "password": "1",
      "expirationDate": "2024-10-13",
      "status": "Legacy (2024)",
      "downloadUrl": "./certs/nhutgg/China_Continent_Property_&_Casualty_Insurance_Company_Ltd_.zip",
      "upstreamUrl": ""
    },
    {
      "fileName": "VIETNAM_POSTS_AND_TELECOMMUNICATIONS_GROUP_HO_CHI_MINH_CITY_TE.zip",
      "name": "VIETNAM POSTS AND TELECOMMUNICATIONS GROUP - HO CHI MINH CITY TELECOM BRANCH",
      "teamId": "JPMH34L85K",
      "source": "Nhut GG",
      "password": "1",
      "expirationDate": "2024-01-12",
      "status": "Legacy (2024)",
      "downloadUrl": "./certs/nhutgg/VIETNAM_POSTS_AND_TELECOMMUNICATIONS_GROUP_HO_CHI_MINH_CITY_TE.zip",
      "upstreamUrl": ""
    },
    {
      "fileName": "iPhone Distribution- Mylan Inc.zip",
      "name": "Mylan Inc.",
      "teamId": "68SXA5MV6R",
      "source": "Nhut GG",
      "password": "1",
      "expirationDate": "2024-12-04",
      "status": "Legacy (2024)",
      "downloadUrl": "./certs/nhutgg/iPhone Distribution- Mylan Inc.zip",
      "upstreamUrl": ""
    }
  ],
  "unsignedIpas": [
    {
      "fileName": "ESign.ipa",
      "appName": "ESign",
      "bundleId": "p3.xyz.yyyue.esign",
      "version": "2.0",
      "minOs": "11.0",
      "sizeMb": 8.32,
      "downloadUrl": "./ipas/ESign.ipa",
      "iconUrl": "./icons/esign.png",
      "description": "On-device iOS IPA signer with .p12 / .mobileprovision import, dylib injection & bundle ID cloning.",
      "tags": [
        "ipasigner",
        "iossigning",
        "nojailbreak",
        "esign"
      ]
    },
    {
      "fileName": "Feather.ipa",
      "appName": "Feather",
      "bundleId": "thewonderofyou.Feather",
      "version": "2.9.0",
      "minOs": "16.0",
      "sizeMb": 13.58,
      "downloadUrl": "./ipas/Feather.ipa",
      "iconUrl": "./icons/feather.png",
      "description": "Open-source native Swift on-device IPA signer powered by Zsign.",
      "tags": [
        "ipasigner",
        "iossigning",
        "nojailbreak",
        "feather"
      ]
    },
    {
      "fileName": "KSign.ipa",
      "appName": "Ksign",
      "bundleId": "nya.asami.ksign",
      "version": "1.6",
      "minOs": "16.0",
      "sizeMb": 15.64,
      "downloadUrl": "./ipas/KSign.ipa",
      "iconUrl": "./icons/ksign.png",
      "description": "Lightweight on-device IPA signer with built-in certificate manager and OTA install.",
      "tags": [
        "ipasigner",
        "iossigning",
        "nojailbreak",
        "ksign"
      ]
    },
    {
      "fileName": "OSign.ipa",
      "appName": "Osign",
      "bundleId": "com.osign.app",
      "version": "2.4.0",
      "minOs": "17.6",
      "sizeMb": 14.86,
      "downloadUrl": "./ipas/OSign.ipa",
      "iconUrl": "./icons/osign.png",
      "description": "Modern on-device IPA signer built on Feather/Zsign with OpenSSL & Vapor.",
      "tags": [
        "ipasigner",
        "iossigning",
        "nojailbreak",
        "osign"
      ]
    },
    {
      "fileName": "ScarletAlpha.ipa",
      "appName": "Scarlet",
      "bundleId": "com.DebianArch.ScarletPersonalXYZZZ",
      "version": "1.0",
      "minOs": "13.0",
      "sizeMb": 14.8,
      "downloadUrl": "./ipas/ScarletAlpha.ipa",
      "iconUrl": "./icons/scarlet.png",
      "description": "On-device iOS sideloader and custom repository app manager.",
      "tags": [
        "ipasigner",
        "iossigning",
        "nojailbreak",
        "scarlet"
      ]
    },
    {
      "fileName": "SideInstaller.ipa",
      "appName": "SideInstaller",
      "bundleId": "com.frizzlem.sideinstaller",
      "version": "1.6.1",
      "minOs": "17.4",
      "sizeMb": 9.73,
      "downloadUrl": "./ipas/SideInstaller.ipa",
      "iconUrl": "./icons/sideinstaller.png",
      "description": "Fast on-device IPA installer utility for iOS 17.4+.",
      "tags": [
        "ipasigner",
        "iossigning",
        "nojailbreak",
        "sideinstaller"
      ]
    },
    {
      "fileName": "Zeus-3.1.4-14.ipa",
      "appName": "Zeus",
      "bundleId": "app.reiko.zeus",
      "version": "3.1.4",
      "minOs": "17.0",
      "sizeMb": 25.18,
      "downloadUrl": "./ipas/Zeus-3.1.4-14.ipa",
      "iconUrl": "./icons/zeus.svg",
      "description": "Zeus iOS sideloading & signing companion tool (iOS 17.0+).",
      "tags": [
        "ipasigner",
        "iossigning",
        "nojailbreak",
        "zeus"
      ]
    }
  ],
  "sources": [
    {
      "name": "Khoindvn (.io.vn)",
      "url": "https://khoindvn.io.vn/"
    },
    {
      "name": "Khoindvn (.com)",
      "url": "https://khoindvn.com/"
    },
    {
      "name": "AppleJr (.net)",
      "url": "https://applejr.net/"
    },
    {
      "name": "AppleJr (.app)",
      "url": "https://applejr.app/"
    },
    {
      "name": "Skibidi Tech",
      "url": "https://skibiditech.co/app.html"
    }
  ]
};

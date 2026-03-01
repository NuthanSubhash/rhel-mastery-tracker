'use strict';

/* =====================================================
   DATA: All 229 RHEL Mastery Topics
   ===================================================== */
const PHASES_DATA = [
  {
    id: 1,
    title: 'Phase 1: Foundation (Beginner)',
    badge: 'Beginner',
    colorClass: 'phase-1',
    sections: [
      {
        id: '1-1',
        title: '1.1 Linux Basics &amp; System Access',
        topics: [
          { id: 1,  title: 'What is Linux / RHEL' },
          { id: 2,  title: 'Open Source Licensing (GPL, etc.)' },
          { id: 3,  title: 'RHEL vs CentOS vs Fedora' },
          { id: 4,  title: 'Installing RHEL (GUI &amp; Kickstart)' },
          { id: 5,  title: 'Console &amp; Virtual Terminals (tty)' },
          { id: 6,  title: 'SSH basics (ssh, scp, sftp)' },
          { id: 7,  title: 'Using the GNOME Desktop' },
          { id: 8,  title: 'Cockpit Web Console' },
          { id: 9,  title: 'Getting Help (man, info, --help)' },
          { id: 10, title: 'Tab Completion &amp; History' },
          { id: 11, title: 'Bash Shell Basics' },
          { id: 12, title: 'Environment Variables' },
          { id: 13, title: 'Input/Output Redirection' },
          { id: 14, title: 'Pipes and Filters' },
          { id: 15, title: 'Command Aliases' },
        ]
      },
      {
        id: '1-2',
        title: '1.2 File System &amp; Navigation',
        topics: [
          { id: 16, title: 'Linux Directory Structure (FHS)' },
          { id: 17, title: 'Navigating Directories (cd, pwd, ls)' },
          { id: 18, title: 'File Types in Linux' },
          { id: 19, title: 'Creating &amp; Removing Files/Dirs' },
          { id: 20, title: 'Copying &amp; Moving Files' },
          { id: 21, title: 'Hard Links &amp; Soft Links' },
          { id: 22, title: 'File Permissions (rwx, chmod)' },
          { id: 23, title: 'Ownership (chown, chgrp)' },
          { id: 24, title: 'Special Permissions (SUID, SGID, Sticky)' },
          { id: 25, title: 'Default Permissions (umask)' },
          { id: 26, title: 'Access Control Lists (ACLs)' },
          { id: 27, title: 'File Searching (find, locate)' },
          { id: 28, title: 'Viewing File Content (cat, less, head, tail)' },
          { id: 29, title: 'Text Processing (grep, awk, sed, cut, sort, uniq)' },
          { id: 30, title: 'Archiving &amp; Compression (tar, gzip, bzip2, xz)' },
        ]
      },
      {
        id: '1-3',
        title: '1.3 User &amp; Group Management',
        topics: [
          { id: 31, title: 'Understanding Users &amp; Groups' },
          { id: 32, title: '/etc/passwd, /etc/shadow, /etc/group' },
          { id: 33, title: 'Creating Users (useradd)' },
          { id: 34, title: 'Modifying Users (usermod)' },
          { id: 35, title: 'Deleting Users (userdel)' },
          { id: 36, title: 'Creating &amp; Managing Groups' },
          { id: 37, title: 'Password Policies (chage)' },
          { id: 38, title: 'Switching Users (su, sudo)' },
          { id: 39, title: 'Configuring sudo Access' },
          { id: 40, title: 'User Resource Limits (ulimit)' },
        ]
      },
      {
        id: '1-4',
        title: '1.4 Process &amp; Service Management',
        topics: [
          { id: 41, title: 'Viewing Processes (ps, top, htop)' },
          { id: 42, title: 'Process Signals (kill, killall, pkill)' },
          { id: 43, title: 'Foreground &amp; Background Jobs' },
          { id: 44, title: 'Process Priority (nice, renice)' },
          { id: 45, title: 'Systemd Architecture' },
          { id: 46, title: 'Managing Services (systemctl)' },
          { id: 47, title: 'Enabling/Disabling Services' },
          { id: 48, title: 'Viewing Service Logs (journalctl)' },
          { id: 49, title: 'Creating Custom Systemd Units' },
          { id: 50, title: 'System Targets (Runlevels)' },
        ]
      },
      {
        id: '1-5',
        title: '1.5 Software Management',
        topics: [
          { id: 51, title: 'RPM Package Manager Basics' },
          { id: 52, title: 'YUM / DNF Package Manager' },
          { id: 53, title: 'Managing Repositories' },
          { id: 54, title: 'Module Streams (AppStream)' },
          { id: 55, title: 'Installing from Source' },
          { id: 56, title: 'Flatpak Basics' },
          { id: 57, title: 'Managing GPG Keys for Repos' },
          { id: 58, title: 'Automatic Updates (dnf-automatic)' },
          { id: 59, title: 'Package Groups' },
          { id: 60, title: 'Querying Package Info' },
        ]
      },
    ]
  },
  {
    id: 2,
    title: 'Phase 2: System Administration (Intermediate)',
    badge: 'Intermediate',
    colorClass: 'phase-2',
    sections: [
      {
        id: '2-1',
        title: '2.1 Storage Management',
        topics: [
          { id: 61, title: 'Block Devices &amp; Partitions' },
          { id: 62, title: 'MBR vs GPT Partitioning' },
          { id: 63, title: 'Partitioning with fdisk/gdisk' },
          { id: 64, title: 'File Systems (ext4, XFS, VFAT)' },
          { id: 65, title: 'Creating &amp; Mounting File Systems' },
          { id: 66, title: '/etc/fstab Configuration' },
          { id: 67, title: 'Swap Space Management' },
          { id: 68, title: 'Logical Volume Manager (LVM) Concepts' },
          { id: 69, title: 'Creating LVM Volumes' },
          { id: 70, title: 'Extending &amp; Reducing LVM' },
          { id: 71, title: 'LVM Snapshots' },
          { id: 72, title: 'Stratis Storage Management' },
          { id: 73, title: 'VDO (Virtual Data Optimizer)' },
          { id: 74, title: 'NFS Client Configuration' },
          { id: 75, title: 'Automounting (autofs)' },
        ]
      },
      {
        id: '2-2',
        title: '2.2 Networking Fundamentals',
        topics: [
          { id: 76, title: 'IP Addressing &amp; Subnetting' },
          { id: 77, title: 'Network Configuration (nmcli, nmtui)' },
          { id: 78, title: 'Managing Network Interfaces' },
          { id: 79, title: 'DNS Client Configuration (/etc/resolv.conf)' },
          { id: 80, title: 'Hostname Configuration' },
          { id: 81, title: 'Routing &amp; Gateway Setup' },
          { id: 82, title: 'Network Troubleshooting (ping, traceroute, ss, netstat)' },
          { id: 83, title: 'Firewall Concepts (firewalld)' },
          { id: 84, title: 'Managing Firewall Zones &amp; Rules' },
          { id: 85, title: 'Rich Rules &amp; Direct Rules' },
          { id: 86, title: 'SELinux Overview &amp; Modes' },
          { id: 87, title: 'SELinux Contexts &amp; Labels' },
          { id: 88, title: 'Managing SELinux Booleans' },
          { id: 89, title: 'Troubleshooting SELinux (audit2why, sealert)' },
          { id: 90, title: 'SELinux Port Labeling' },
        ]
      },
      {
        id: '2-3',
        title: '2.3 Scheduling &amp; Logging',
        topics: [
          { id: 91,  title: 'Cron Job Scheduling' },
          { id: 92,  title: 'Anacron' },
          { id: 93,  title: 'at Command (One-time Tasks)' },
          { id: 94,  title: 'Systemd Timers' },
          { id: 95,  title: 'System Logging (rsyslog)' },
          { id: 96,  title: 'Journald &amp; journalctl' },
          { id: 97,  title: 'Log Rotation (logrotate)' },
          { id: 98,  title: 'Remote Logging' },
          { id: 99,  title: 'Audit System (auditd)' },
          { id: 100, title: 'Audit Rules &amp; Reports' },
        ]
      },
      {
        id: '2-4',
        title: '2.4 Boot Process &amp; Troubleshooting',
        topics: [
          { id: 101, title: 'BIOS vs UEFI' },
          { id: 102, title: 'GRUB2 Bootloader' },
          { id: 103, title: 'Kernel Boot Parameters' },
          { id: 104, title: 'Boot Process Stages' },
          { id: 105, title: 'Resetting Root Password' },
          { id: 106, title: 'Rescue &amp; Emergency Mode' },
          { id: 107, title: 'Troubleshooting Boot Issues' },
          { id: 108, title: 'Kernel Module Management' },
          { id: 109, title: 'Rebuilding initramfs' },
          { id: 110, title: 'Managing System Recovery' },
        ]
      },
      {
        id: '2-5',
        title: '2.5 Basic Security',
        topics: [
          { id: 111, title: 'Password Policies &amp; PAM' },
          { id: 112, title: 'SSH Key Authentication' },
          { id: 113, title: 'SSH Hardening' },
          { id: 114, title: 'TCP Wrappers (/etc/hosts.allow, hosts.deny)' },
          { id: 115, title: 'Configuring Time Services (chrony)' },
          { id: 116, title: 'System-wide Crypto Policies' },
          { id: 117, title: 'Pluggable Authentication Modules (PAM)' },
          { id: 118, title: 'AIDE (Advanced Intrusion Detection)' },
          { id: 119, title: 'Basic IPtables/nftables' },
          { id: 120, title: 'Fail2Ban Basics' },
        ]
      },
    ]
  },
  {
    id: 3,
    title: 'Phase 3: Advanced Administration',
    badge: 'Advanced',
    colorClass: 'phase-3',
    sections: [
      {
        id: '3-1',
        title: '3.1 Advanced Storage',
        topics: [
          { id: 121, title: 'iSCSI Initiator Configuration' },
          { id: 122, title: 'Multipath I/O (DM-Multipath)' },
          { id: 123, title: 'RAID Configuration (mdadm)' },
          { id: 124, title: 'Encrypted Storage (LUKS)' },
          { id: 125, title: 'Network-Attached Storage (NAS)' },
          { id: 126, title: 'GlusterFS Basics' },
          { id: 127, title: 'Ceph Storage Basics' },
          { id: 128, title: 'Storage Performance Tuning' },
          { id: 129, title: 'Disk Quotas' },
          { id: 130, title: 'Advanced LVM (Thin Provisioning, Cache)' },
        ]
      },
      {
        id: '3-2',
        title: '3.2 Advanced Networking',
        topics: [
          { id: 131, title: 'Network Bonding &amp; Teaming' },
          { id: 132, title: 'VLANs' },
          { id: 133, title: 'Bridge Networking' },
          { id: 134, title: 'IPv6 Configuration' },
          { id: 135, title: 'Advanced DNS (BIND)' },
          { id: 136, title: 'DHCP Server Configuration' },
          { id: 137, title: 'Network Namespaces' },
          { id: 138, title: 'Traffic Control (tc)' },
          { id: 139, title: 'WireGuard VPN' },
          { id: 140, title: 'Network Performance Tuning' },
        ]
      },
      {
        id: '3-3',
        title: '3.3 Web &amp; Application Services',
        topics: [
          { id: 141, title: 'Apache HTTP Server (httpd)' },
          { id: 142, title: 'Apache Virtual Hosts' },
          { id: 143, title: 'Apache SSL/TLS Configuration' },
          { id: 144, title: 'Nginx Basics' },
          { id: 145, title: 'Nginx Reverse Proxy' },
          { id: 146, title: 'HAProxy Load Balancing' },
          { id: 147, title: 'MariaDB/MySQL Setup' },
          { id: 148, title: 'PostgreSQL Setup' },
          { id: 149, title: 'PHP/Python Application Deployment' },
          { id: 150, title: 'Tomcat / JBoss Basics' },
        ]
      },
      {
        id: '3-4',
        title: '3.4 Directory &amp; Authentication Services',
        topics: [
          { id: 151, title: 'LDAP Concepts' },
          { id: 152, title: 'FreeIPA / IdM Server Setup' },
          { id: 153, title: 'IdM Client Enrollment' },
          { id: 154, title: 'Kerberos Authentication' },
          { id: 155, title: 'SSSD Configuration' },
          { id: 156, title: 'Centralized sudo via IdM' },
          { id: 157, title: 'Certificate Management' },
          { id: 158, title: 'Host-Based Access Control (HBAC)' },
          { id: 159, title: 'Two-Factor Authentication' },
          { id: 160, title: 'Active Directory Integration' },
        ]
      },
      {
        id: '3-5',
        title: '3.5 Containerization',
        topics: [
          { id: 161, title: 'Container Concepts' },
          { id: 162, title: 'Podman Basics' },
          { id: 163, title: 'Managing Container Images' },
          { id: 164, title: 'Running Containers with Podman' },
          { id: 165, title: 'Container Networking' },
          { id: 166, title: 'Container Storage (Volumes)' },
          { id: 167, title: 'Building Images with Containerfile' },
          { id: 168, title: 'Rootless Containers' },
          { id: 169, title: 'Systemd &amp; Containers (Quadlet)' },
          { id: 170, title: 'Container Registries' },
        ]
      },
      {
        id: '3-6',
        title: '3.6 Virtualization',
        topics: [
          { id: 171, title: 'KVM / libvirt Overview' },
          { id: 172, title: 'Creating VMs with virt-install' },
          { id: 173, title: 'Managing VMs (virsh)' },
          { id: 174, title: 'Virtual Networking' },
          { id: 175, title: 'VM Snapshots &amp; Cloning' },
        ]
      },
    ]
  },
  {
    id: 4,
    title: 'Phase 4: Enterprise &amp; DevOps',
    badge: 'Enterprise',
    colorClass: 'phase-4',
    sections: [
      {
        id: '4-1',
        title: '4.1 Automation with Ansible',
        topics: [
          { id: 176, title: 'Ansible Architecture &amp; Concepts' },
          { id: 177, title: 'Installing Ansible' },
          { id: 178, title: 'Inventory Management' },
          { id: 179, title: 'Ad-hoc Commands' },
          { id: 180, title: 'Writing Playbooks' },
          { id: 181, title: 'Variables &amp; Facts' },
          { id: 182, title: 'Conditionals &amp; Loops' },
          { id: 183, title: 'Handlers &amp; Roles' },
          { id: 184, title: 'Ansible Galaxy' },
          { id: 185, title: 'Ansible Vault' },
          { id: 186, title: 'Jinja2 Templating' },
          { id: 187, title: 'Troubleshooting Ansible' },
        ]
      },
      {
        id: '4-2',
        title: '4.2 System Performance &amp; Tuning',
        topics: [
          { id: 188, title: 'Performance Monitoring Tools (sar, vmstat, iostat)' },
          { id: 189, title: 'Memory Management &amp; Tuning' },
          { id: 190, title: 'CPU Tuning (tuned)' },
          { id: 191, title: 'I/O Scheduling &amp; Tuning' },
          { id: 192, title: 'Network Performance Analysis' },
          { id: 193, title: 'Kernel Parameter Tuning (sysctl)' },
          { id: 194, title: 'cgroups v2' },
          { id: 195, title: 'Resource Management with systemd' },
          { id: 196, title: 'NUMA Awareness' },
          { id: 197, title: 'Performance Co-Pilot (PCP)' },
        ]
      },
      {
        id: '4-3',
        title: '4.3 High Availability &amp; Clustering',
        topics: [
          { id: 198, title: 'HA Concepts' },
          { id: 199, title: 'Pacemaker &amp; Corosync' },
          { id: 200, title: 'Configuring Cluster Resources' },
          { id: 201, title: 'Fencing &amp; STONITH' },
          { id: 202, title: 'Cluster Networking' },
          { id: 203, title: 'GFS2 File System' },
          { id: 204, title: 'Load Balancing Strategies' },
          { id: 205, title: 'Disaster Recovery Planning' },
        ]
      },
      {
        id: '4-4',
        title: '4.4 Backup &amp; Recovery',
        topics: [
          { id: 206, title: 'Backup Strategies' },
          { id: 207, title: 'rsync &amp; Remote Backups' },
          { id: 208, title: 'Bacula / Amanda Basics' },
          { id: 209, title: 'Database Backup (mysqldump, pg_dump)' },
          { id: 210, title: 'Snapshot-based Backups' },
          { id: 211, title: 'Bare Metal Recovery' },
        ]
      },
      {
        id: '4-5',
        title: '4.5 Monitoring &amp; Observability',
        topics: [
          { id: 212, title: 'Nagios / Icinga Basics' },
          { id: 213, title: 'Prometheus &amp; Node Exporter' },
          { id: 214, title: 'Grafana Dashboards' },
          { id: 215, title: 'ELK Stack Basics' },
          { id: 216, title: 'SNMP Monitoring' },
          { id: 217, title: 'Custom Monitoring Scripts' },
          { id: 218, title: 'Alerting &amp; Notification Setup' },
          { id: 219, title: 'Log Analysis &amp; Visualization' },
        ]
      },
      {
        id: '4-6',
        title: '4.6 Security Hardening &amp; Compliance',
        topics: [
          { id: 220, title: 'CIS Benchmarks for RHEL' },
          { id: 221, title: 'OpenSCAP Security Scanning' },
          { id: 222, title: 'SCAP Workbench' },
          { id: 223, title: 'RHEL Security Profiles' },
          { id: 224, title: 'Vulnerability Management' },
          { id: 225, title: 'Security Patching Strategies' },
          { id: 226, title: 'Incident Response Basics' },
          { id: 227, title: 'Forensics Tools (RHEL)' },
          { id: 228, title: 'Compliance Reporting' },
          { id: 229, title: 'Security Automation with Ansible' },
        ]
      },
    ]
  },
];

const TOTAL_TOPICS = 229;

/* =====================================================
   STATE
   ===================================================== */
let checkedState = {}; // { 'topic-N': true/false }
let darkMode = false;
let searchQuery = '';

/* =====================================================
   LOCAL STORAGE
   ===================================================== */
function saveState() {
  try {
    localStorage.setItem('rhel-tracker-checked', JSON.stringify(checkedState));
    localStorage.setItem('rhel-tracker-dark', JSON.stringify(darkMode));
  } catch (e) { /* storage unavailable */ }
}

function loadState() {
  try {
    const checked = localStorage.getItem('rhel-tracker-checked');
    const dark    = localStorage.getItem('rhel-tracker-dark');
    if (checked) checkedState = JSON.parse(checked);
    if (dark)    darkMode     = JSON.parse(dark);
  } catch (e) {
    checkedState = {};
    darkMode = false;
  }
}

/* =====================================================
   RENDER: Build the entire DOM from data
   ===================================================== */
function renderPhases() {
  const container = document.getElementById('phases-container');
  container.innerHTML = '';

  PHASES_DATA.forEach(phase => {
    // Phase section element
    const section = document.createElement('section');
    section.id        = `phase-${phase.id}`;
    section.className = `phase ${phase.colorClass}`;

    // Phase header
    const phaseHeader = document.createElement('div');
    phaseHeader.className = 'phase-header';

    const totalPhaseTopics = phase.sections.reduce((s, sec) => s + sec.topics.length, 0);

    phaseHeader.innerHTML = `
      <div class="phase-title-row">
        <h2>
          ${phase.title}
          <span class="phase-badge">${phase.badge}</span>
        </h2>
        <span class="phase-progress-text" id="phase-${phase.id}-text">0 / ${totalPhaseTopics}</span>
      </div>
      <div class="phase-bar-wrap">
        <div class="phase-bar-fill" id="phase-${phase.id}-bar"></div>
      </div>`;
    section.appendChild(phaseHeader);

    // Section cards
    phase.sections.forEach(sec => {
      const card = document.createElement('div');
      card.id        = `section-${sec.id}`;
      card.className = 'section-card';

      const topicCount = sec.topics.length;

      const cardHeader = document.createElement('div');
      cardHeader.className = 'section-card-header';
      cardHeader.innerHTML = `
        <div class="section-title-wrap">
          <h3>${sec.title}</h3>
          <div class="section-progress-row">
            <div class="section-bar-wrap">
              <div class="section-bar-fill" id="sec-${sec.id}-bar"></div>
            </div>
            <span class="section-progress-text" id="sec-${sec.id}-text">0 / ${topicCount}</span>
          </div>
        </div>
        <span class="section-complete-badge" id="sec-${sec.id}-badge">✓ Complete</span>`;
      card.appendChild(cardHeader);

      // Topic list
      const ul = document.createElement('ul');
      ul.className = 'topic-list';

      sec.topics.forEach(topic => {
        const li = document.createElement('li');
        li.dataset.topicId = `topic-${topic.id}`;

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.id   = `topic-${topic.id}`;
        cb.checked = !!checkedState[`topic-${topic.id}`];

        const label = document.createElement('label');
        label.htmlFor = `topic-${topic.id}`;
        // Use textContent to avoid XSS – decode HTML entities first
        label.textContent = `${topic.id}. ${decodeHTMLEntities(topic.title)}`;

        cb.addEventListener('change', () => onTopicToggle(cb, sec.id, phase.id));

        li.appendChild(cb);
        li.appendChild(label);
        ul.appendChild(li);
      });

      card.appendChild(ul);
      section.appendChild(card);
    });

    container.appendChild(section);
  });
}

/* Decode HTML entities used in data strings (for textContent / plain-text output) */
function decodeHTMLEntities(str) {
  const el = document.createElement('textarea');
  el.innerHTML = str;
  return el.value;
}

/* =====================================================
   RENDER: Sidebar
   ===================================================== */
function renderSidebar() {
  const nav = document.getElementById('sidebar-nav');
  nav.innerHTML = '';

  PHASES_DATA.forEach(phase => {
    const phaseHeader = document.createElement('div');
    phaseHeader.className = 'sidebar-phase-header';
    phaseHeader.innerHTML = `<span class="sidebar-phase-dot dot-${phase.colorClass}"></span>${phase.title}`;
    nav.appendChild(phaseHeader);

    phase.sections.forEach(sec => {
      const topicCount = sec.topics.length;
      const completedCount = sec.topics.filter(t => !!checkedState[`topic-${t.id}`]).length;

      const btn = document.createElement('button');
      btn.className = 'sidebar-link';
      btn.dataset.sectionId = `section-${sec.id}`;
      btn.innerHTML = `
        <span class="sidebar-link-label">${sec.title}</span>
        <span class="sidebar-count" id="sidebar-count-${sec.id}">${completedCount}/${topicCount}</span>`;
      if (completedCount === topicCount) btn.classList.add('section-done');

      btn.addEventListener('click', () => scrollToSection(`section-${sec.id}`));
      nav.appendChild(btn);

      // Mini progress bar
      const miniBar = document.createElement('div');
      miniBar.className = 'sidebar-mini-bar';
      const miniFill = document.createElement('div');
      miniFill.className = `sidebar-mini-fill dot-${phase.colorClass}`;
      miniFill.id = `sidebar-bar-${sec.id}`;
      miniFill.style.background = getPhaseColor(phase.id);
      miniFill.style.width = topicCount > 0 ? `${(completedCount / topicCount) * 100}%` : '0%';
      miniBar.appendChild(miniFill);
      nav.appendChild(miniBar);
    });
  });
}

function getPhaseColor(phaseId) {
  const colors = { 1: '#3b82f6', 2: '#22c55e', 3: '#f97316', 4: '#a855f7' };
  return colors[phaseId] || '#3b82f6';
}

/* =====================================================
   PROGRESS UPDATES
   ===================================================== */
function updateAllProgress() {
  let totalCompleted = 0;

  PHASES_DATA.forEach(phase => {
    let phaseCompleted = 0;
    let phaseTotal = 0;

    phase.sections.forEach(sec => {
      const completed = sec.topics.filter(t => !!checkedState[`topic-${t.id}`]).length;
      const total     = sec.topics.length;

      phaseCompleted += completed;
      phaseTotal     += total;
      totalCompleted += completed;

      // Section bar
      const pct = total > 0 ? (completed / total) * 100 : 0;
      const barEl  = document.getElementById(`sec-${sec.id}-bar`);
      const txtEl  = document.getElementById(`sec-${sec.id}-text`);
      const badge  = document.getElementById(`sec-${sec.id}-badge`);
      const sidebarCount = document.getElementById(`sidebar-count-${sec.id}`);
      const sidebarBar   = document.getElementById(`sidebar-bar-${sec.id}`);
      const sidebarLink  = document.querySelector(`[data-section-id="section-${sec.id}"]`);

      if (barEl) barEl.style.width = `${pct}%`;
      if (txtEl) txtEl.textContent = `${completed} / ${total}`;
      if (badge) badge.classList.toggle('visible', completed === total && total > 0);
      if (sidebarCount) {
        sidebarCount.textContent = `${completed}/${total}`;
      }
      if (sidebarBar) sidebarBar.style.width = `${pct}%`;
      if (sidebarLink) sidebarLink.classList.toggle('section-done', completed === total && total > 0);
    });

    // Phase bar
    const phaseBarEl  = document.getElementById(`phase-${phase.id}-bar`);
    const phaseTextEl = document.getElementById(`phase-${phase.id}-text`);
    const phasePct    = phaseTotal > 0 ? (phaseCompleted / phaseTotal) * 100 : 0;
    if (phaseBarEl)  phaseBarEl.style.width  = `${phasePct}%`;
    if (phaseTextEl) phaseTextEl.textContent = `${phaseCompleted} / ${phaseTotal}`;
  });

  // Overall bar
  const overallPct = (totalCompleted / TOTAL_TOPICS) * 100;
  const overallBar = document.getElementById('overall-progress-fill');
  const statComp   = document.getElementById('stat-completed');
  const statRem    = document.getElementById('stat-remaining');
  const statPct    = document.getElementById('stat-percent');

  if (overallBar) overallBar.style.width = `${overallPct}%`;
  if (statComp)   statComp.textContent   = totalCompleted;
  if (statRem)    statRem.textContent    = TOTAL_TOPICS - totalCompleted;
  if (statPct)    statPct.textContent    = `${Math.round(overallPct)}%`;
}

/* =====================================================
   EVENT: Topic Checkbox Toggle
   ===================================================== */
function onTopicToggle(cb, secId, phaseId) {
  checkedState[cb.id] = cb.checked;
  saveState();
  updateAllProgress();
}

/* =====================================================
   DARK MODE
   ===================================================== */
function applyDarkMode() {
  document.body.classList.toggle('dark', darkMode);
  document.body.classList.toggle('light', !darkMode);
  const btn = document.getElementById('dark-mode-toggle');
  if (btn) btn.textContent = darkMode ? '☀️' : '🌙';
}

/* =====================================================
   SEARCH / FILTER
   ===================================================== */
function applySearch(query) {
  searchQuery = query.trim().toLowerCase();
  let anyVisible = false;

  document.querySelectorAll('.topic-list li').forEach(li => {
    const label = li.querySelector('label');
    if (!label) return;

    const text = label.textContent.toLowerCase();

    if (!searchQuery || text.includes(searchQuery)) {
      li.classList.remove('hidden');
      anyVisible = true;
      // Highlight matches
      if (searchQuery) {
        const raw = label.textContent;
        const idx = raw.toLowerCase().indexOf(searchQuery);
        if (idx !== -1) {
          label.innerHTML =
            escapeHTML(raw.slice(0, idx)) +
            `<mark class="hl">${escapeHTML(raw.slice(idx, idx + searchQuery.length))}</mark>` +
            escapeHTML(raw.slice(idx + searchQuery.length));
        } else {
          label.textContent = raw;
        }
      } else {
        // Clear any highlight markup left from a previous search
        const plain = label.textContent;
        label.textContent = plain;
      }
    } else {
      li.classList.add('hidden');
    }
  });

  // Show/hide section cards & phases based on visible topics
  document.querySelectorAll('.section-card').forEach(card => {
    const visibleItems = card.querySelectorAll('.topic-list li:not(.hidden)');
    card.style.display = (searchQuery && visibleItems.length === 0) ? 'none' : '';
  });

  document.querySelectorAll('.phase').forEach(ph => {
    const visibleCards = ph.querySelectorAll('.section-card:not([style*="display: none"])');
    ph.style.display = (searchQuery && visibleCards.length === 0) ? 'none' : '';
  });

  const noResults = document.getElementById('no-results-msg');
  if (noResults) noResults.classList.toggle('visible', searchQuery !== '' && !anyVisible);
}

function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* =====================================================
   SCROLL & SIDEBAR ACTIVE STATE
   ===================================================== */
function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const headerHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 60;
  const y = el.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
  window.scrollTo({ top: y, behavior: 'smooth' });

  // Close sidebar on mobile
  if (window.innerWidth <= 768) closeSidebar();
}

function setupIntersectionObserver() {
  const headerHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 60;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id;
        document.querySelectorAll('.sidebar-link').forEach(link => {
          link.classList.toggle('active', link.dataset.sectionId === sectionId);
        });
      }
    });
  }, {
    rootMargin: `-${headerHeight + 10}px 0px -55% 0px`,
    threshold: 0,
  });

  document.querySelectorAll('.section-card').forEach(card => observer.observe(card));
}

/* =====================================================
   SCROLL TO TOP BUTTON
   ===================================================== */
function setupScrollTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* =====================================================
   MOBILE SIDEBAR
   ===================================================== */
function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebar-overlay').classList.add('visible');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('visible');
}

/* =====================================================
   TOAST NOTIFICATIONS
   ===================================================== */
function showToast(message, type = 'info', duration = 3000) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || icons.info}</span><span>${escapeHTML(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, duration);
}

/* =====================================================
   MODAL / CONFIRM DIALOG
   ===================================================== */
let pendingConfirmCallback = null;

function showConfirmModal(title, message, onConfirm) {
  document.getElementById('modal-title').textContent   = title;
  document.getElementById('modal-message').textContent = message;
  pendingConfirmCallback = onConfirm;
  document.getElementById('modal-overlay').classList.add('visible');
}

function hideModal() {
  document.getElementById('modal-overlay').classList.remove('visible');
  pendingConfirmCallback = null;
}

/* =====================================================
   RESET PROGRESS
   ===================================================== */
function resetProgress() {
  showConfirmModal(
    'Reset All Progress?',
    'This will clear all 229 completed topics. This action cannot be undone.',
    () => {
      checkedState = {};
      saveState();
      // Uncheck all checkboxes
      document.querySelectorAll('.topic-list input[type="checkbox"]').forEach(cb => {
        cb.checked = false;
      });
      // Reset label styles (remove strikethrough by updating DOM)
      updateAllProgress();
      showToast('Progress reset successfully.', 'success');
    }
  );
}

/* =====================================================
   EXPORT PROGRESS
   ===================================================== */
function exportProgress() {
  const lines = ['RHEL Mastery Progress Report', '='.repeat(40), ''];
  let totalDone = 0;

  PHASES_DATA.forEach(phase => {
    const phaseTopics  = phase.sections.reduce((s, sec) => s + sec.topics.length, 0);
    const phaseDone    = phase.sections.reduce((s, sec) =>
      s + sec.topics.filter(t => !!checkedState[`topic-${t.id}`]).length, 0);
    lines.push(`\n${decodeHTMLEntities(phase.title)} — ${phaseDone}/${phaseTopics}`);
    lines.push('-'.repeat(40));

    phase.sections.forEach(sec => {
      const done = sec.topics.filter(t => !!checkedState[`topic-${t.id}`]).length;
      lines.push(`  ${decodeHTMLEntities(sec.title)} (${done}/${sec.topics.length})`);
      sec.topics.forEach(topic => {
        const checked = checkedState[`topic-${topic.id}`] ? '✓' : '○';
        lines.push(`    ${checked} ${topic.id}. ${decodeHTMLEntities(topic.title)}`);
      });
    });

    totalDone += phaseDone;
  });

  const pct = Math.round((totalDone / TOTAL_TOPICS) * 100);
  lines.unshift(`Overall: ${totalDone}/${TOTAL_TOPICS} topics (${pct}%)`, '');

  const text    = lines.join('\n');
  const blob    = new Blob([text], { type: 'text/plain' });
  const url     = URL.createObjectURL(blob);
  const a       = document.createElement('a');
  a.href        = url;
  a.download    = `rhel-progress-${new Date().toISOString().split('T')[0]}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Progress exported!', 'success');
}

/* =====================================================
   KEYBOARD NAVIGATION
   ===================================================== */
function setupKeyboard() {
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      hideModal();
      closeSidebar();
    }
    // Ctrl+K / Cmd+K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      document.getElementById('search-input')?.focus();
    }
  });
}

/* =====================================================
   INIT
   ===================================================== */
function init() {
  loadState();

  // Render DOM
  renderPhases();
  renderSidebar();

  // Apply dark mode
  applyDarkMode();

  // Update all progress bars from loaded state
  updateAllProgress();

  // Intersection observer for sidebar active
  setupIntersectionObserver();

  // Scroll to top button
  setupScrollTop();

  // Keyboard shortcuts
  setupKeyboard();

  /* ----- Event Listeners ----- */

  // Dark mode toggle
  document.getElementById('dark-mode-toggle')?.addEventListener('click', () => {
    darkMode = !darkMode;
    applyDarkMode();
    saveState();
  });

  // Hamburger (mobile)
  document.getElementById('hamburger-btn')?.addEventListener('click', () => {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
  });

  // Sidebar overlay click
  document.getElementById('sidebar-overlay')?.addEventListener('click', closeSidebar);

  // Search
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener('input', e => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => applySearch(e.target.value), 150);
    });
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        searchInput.value = '';
        applySearch('');
        searchInput.blur();
      }
    });
  }

  // Reset button
  document.getElementById('reset-btn')?.addEventListener('click', resetProgress);

  // Export button
  document.getElementById('export-btn')?.addEventListener('click', exportProgress);

  // Modal cancel
  document.getElementById('modal-cancel')?.addEventListener('click', hideModal);

  // Modal confirm
  document.getElementById('modal-confirm')?.addEventListener('click', () => {
    if (typeof pendingConfirmCallback === 'function') pendingConfirmCallback();
    hideModal();
  });

  // Click outside modal
  document.getElementById('modal-overlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) hideModal();
  });

  // Add no-results message element
  const noMsg = document.createElement('div');
  noMsg.id = 'no-results-msg';
  noMsg.className = 'no-results-msg';
  noMsg.textContent = '🔍 No topics match your search.';
  document.getElementById('phases-container')?.after(noMsg);
}

// Run after DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

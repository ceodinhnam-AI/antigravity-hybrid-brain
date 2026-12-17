"""Reusable SSH/SFTP deployment helper for Flatsome Child Theme & UX Builder CSS.
Configure SSH_HOST, SSH_PORT, SSH_USER, SSH_PASS, WP_ROOT in environment or .env.
"""
import os
import paramiko


def deploy_theme_files(local_theme_dir: str) -> int:
    host = os.environ["SSH_HOST"]
    port = int(os.environ.get("SSH_PORT", "22"))
    user = os.environ["SSH_USER"]
    password = os.environ["SSH_PASS"]
    wp_root = os.environ["WP_ROOT"].rstrip("/")
    remote_theme = f"{wp_root}/wp-content/themes/flatsome-child"

    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    ssh.connect(host, port=port, username=user, password=password, timeout=30)
    sftp = ssh.open_sftp()

    files = [
        ("functions.php", f"{remote_theme}/functions.php"),
        ("category.php", f"{remote_theme}/category.php"),
        ("single.php", f"{remote_theme}/single.php"),
        (os.path.join("assets", "css", "hh-native.css"), f"{remote_theme}/assets/css/hh-native.css"),
    ]
    for rel_local, rem_path in files:
        lp = os.path.join(local_theme_dir, rel_local)
        if os.path.exists(lp):
            sftp.put(lp, rem_path)
            print(f"Uploaded {rel_local} -> {rem_path}")
    sftp.close()

    _, out, _ = ssh.exec_command(f"php -l {remote_theme}/functions.php && php -l {remote_theme}/category.php")
    print(out.read().decode("utf-8", errors="replace").strip())
    rc = out.channel.recv_exit_status()
    ssh.close()
    return rc


if __name__ == "__main__":
    base = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "themes", "flatsome-child"))
    raise SystemExit(deploy_theme_files(base))

#!/usr/bin/env python
import os
import sys

if __name__ == "__main__":
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
    from django.core.management import execute_from_command_line
    if sys.argv[1:2] == ["runserver"]:
        from pathlib import Path
        from django.utils.autoreload import autoreload_started

        def watch_local_settings(sender, **kwargs):
            sender.extra_files.add(Path(__file__).resolve().with_name(".env"))

        autoreload_started.connect(watch_local_settings)

    execute_from_command_line(sys.argv)

#!/usr/bin/env bash

source ./0-1-base-apt.sh

apt-update
  apt-install \
    docker-cli docker-compose
apt-clear

# log version & info
docker --version
docker-compose --version
docker compose version # should also work

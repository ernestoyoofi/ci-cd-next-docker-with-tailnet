# 🐈 CI/CD Next.js + Docker With Tailnet (Tailscale)

This repository helps you deploy to your server with Tailscale in the CI/CD (Continuous integration & Continuous delivery/deployment) system. This method also helps secure your network with Tailscale by managing ACLs (Access Control).

## 📦 Prerequisites

- Have Linux Or Server To Deployment
- Have Tailscale Account (For SSH Network)

## 🔥 Setup On Your Server

1. Create all setup like SSH Key, Docker and Tailscale.

   To install Docker, please check [offical documentation](https://docs.docker.com/engine/install/)

   ```bash
   # Create sshkey
   root@debian:~# ssh-keygen -t ed25519 -C "deployment@debian"
   Generating public/private ed25519 key pair.
   Enter file in which to save the key (/root/.ssh/id_ed25519):
   Enter passphrase (empty for no passphrase):
   Enter same passphrase again:
   Your identification has been saved in /root/.ssh/id_ed25519
   Your public key has been saved in /root/.ssh/id_ed25519.pub
   The key fingerprint is:
   SHA256:pT1BWC/*******iTHnsjLY******** deployment@debian
   The key's randomart image is:
   +--[ED25519 256]--+
   |Eo       oo      |
   |=+      .o o     |
   |+oo       B .    |
   |..o o    = +     |
   |   + o  S +      |
   |    o .. . .     |
   |   o ..++ o .    |
   |  . o +o*+.B .   |
   |   . . +*OB++    |
   +----[SHA256]-----+

   # Adding sshkey to authorized key
   root@debian:~# cat ~/.ssh/id_ed25519.pub >> ~/.ssh/authorized_keys
   ```

   ```bash
   # Please backup default dns configuration /etc/resolv.conf!
   cp /etc/resolv.conf ~/resolv.conf-bak
   # Install Tailscale
   curl -fsSL https://tailscale.com/install.sh | sh
   # Disable MagicDNS
   tailscale set --accept-dns=false
   ```

    ```bash
    # Docker compose for services
    mkdir ~/test-deploy
    cd ~/test-deploy
    exit

    # Copy file docker compose to server
    scp ./docker-compose.yml root@192.168.45.71:/root/test-deploy/docker-compose.yml
    ssh root@192.168.45.71
    cd ~/test-deploy
    ```

2. Login your Tailscale

   ```bash
   # Start
   tailscale up
   ```

3. You will notice that there is a link to log in

   ![You will notice that there is a link to log in](./md-assets/2.%20Login%20Tailscale.png)

4. Open link to your browser and select login account
5. Connected to tailnet
6. Success!, but need to approve your device

   ![Success!, but need to approve your device](./md-assets/2.3%20See%20A%20Warning%20To%20Approve.png)

7. Add tag on ACLs

   ![Add tag on ACLs](./md-assets/2.4%20Create%20Tag.png)

8. And adding tag to your device
9. Now, approve your device

   ![Now, approve your device](./md-assets/2.6%20And%20Approve%20It.png)

10. And now, your server has IP from tailscale start with 100 like 100.x.x.0/24 subnets.

   ![And now, your server has IP from tailscale start with 100 like 100.x.x.0/24 subnets.](./md-assets/2.7%20Your%20Server%20Have%20Random%20IP%20From%20Tailscale.png)

## 🛠️ Create System CI/CD With Github Actions

You have private or public repo on [this folder](./.github) to example file build, and change on ssh action

And you need adding secret key on your repository (https://github.com/-username-/-repo-/settings/secrets/actions).

Here are the keys:

- SERVER_HOST: Tailscale IP address
- SERVER_KEY: The .pub key you generated earlier (-----BEGIN OPENSSH PRIVATE KEY....PRIVATE KEY-----)
- SERVER_USER: The account used for deployment on the server (here we use root for sampling purposes)
- TAILSCALE_CLIENT_ID: Obtained from generating Tailscale OAuth (https://login.tailscale.com/admin/settings/oauth)
- TAILSCALE_CLIENT_SECRET: Obtained from generating Tailscale OAuth (https://login.tailscale.com/admin/settings/oauth)
- TOKEN_GITHUB: Obtained from generate Developer Key Github

And try example one like private or public yml, and automaticly github action running that actions and now done to deploy this app on Docker with CI/CD and Tailnet!

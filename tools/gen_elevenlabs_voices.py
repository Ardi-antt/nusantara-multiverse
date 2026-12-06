#!/usr/bin/env python3
"""
Generator Voiceover ElevenLabs (eleven_multilingual_v2) untuk 10 Karakter Lokal Indonesia:
ayu, raka, bayu, dimas, arga, jawara, bima, pakbos, reza, fajar.

TIDAK menyentuh aset suara asli internet milik rebirth, decade, bimax, & torga!

Cara pakai:
  set ELEVENLABS_API_KEY=sk_...
  python tools/gen_elevenlabs_voices.py
atau:
  python tools/gen_elevenlabs_voices.py --key sk_...
"""
import argparse, base64, json, os, sys, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOUNDBANK_PATH = os.path.join(ROOT, 'assets', 'audio', 'soundbank.json')

# 10 Profil Suara ElevenLabs Multilingual v2 berbeda untuk 10 karakter lokal Indonesia
LOCAL_VOICES = {
    'ayu': {
        'voice_id': 'EXAVITQu4vr4xnSDxMaL', # Sarah — lincah, jernih, penuh semangat
        'style': 0.55, 'stability': 0.45,
        'lines': {
            'atk':   'Hyaah! Rasakan ini!',
            'heavy': 'Tendangan Garuda!',
            'hurt':  'Aduh! Lumayan juga!',
            'super': 'Bola Caos Denim! Tameng Batik Nusantara!',
            'win':   'Jaket jeans anti kalah! Menang telak!',
            'taunt': 'Ayo maju, jangan ragu!'
        }
    },
    'raka': {
        'voice_id': 'TxGEqnHWrfWFTfGW9XjX', # Josh — tenang, dalam, berwibawa
        'style': 0.40, 'stability': 0.58,
        'lines': {
            'atk':   'Hmph! Terlalu terbuka.',
            'heavy': 'Tebasan Bayangan!',
            'hurt':  'Ugh! Serangan tajam.',
            'super': 'Gerhana Seribu Keris! Habislah kau!',
            'win':   'Ketenangan batin selalu menang.',
            'taunt': 'Tunjukkan jurus terbaikmu.'
        }
    },
    'bayu': {
        'voice_id': 'ErXwobaYiN019PkySvjV', # Antoni — energik, sporty, berapi-api
        'style': 0.62, 'stability': 0.42,
        'lines': {
            'atk':   'Gas terus! Haaah!',
            'heavy': 'Badai Embun Bromo!',
            'hurt':  'Waduh! Kena juga!',
            'super': 'Pralaya Topan Es Bromo! Meluncur!',
            'win':   'Siap-siap kena kombo lagi ya!',
            'taunt': 'Gas terus, jangan kendor!'
        }
    },
    'dimas': {
        'voice_id': 'VR6AewLTigWG4xSOukaG', # Arnold — dingin, cepat, tajam
        'style': 0.45, 'stability': 0.55,
        'lines': {
            'atk':   'Cih! Terlalu lambat!',
            'heavy': 'Cakra Angin Malam!',
            'hurt':  'Tch! Boleh juga!',
            'super': 'Badai Cakra Bayangan Malam!',
            'win':   'Kau bahkan tak sempat melihat gerakanku.',
            'taunt': 'Lihat baik-baik gerakanku.'
        }
    },
    'arga': {
        'voice_id': 'pNInz6obpgDQGcFmaJgB', # Adam — tegas, gagah, membara
        'style': 0.58, 'stability': 0.46,
        'lines': {
            'atk':   'Haaah! Terima ini!',
            'heavy': 'Pukulan Naga Emas!',
            'hurt':  'Arrgh! Tidak mempan!',
            'super': 'Inferno Naga Meteor! Rasakan amarah api!',
            'win':   'Jaket putihku tetap bersih tanpa noda!',
            'taunt': 'Jaket putih nggak boleh kotor! Ayo sini!'
        }
    },
    'jawara': {
        'voice_id': '2EiwWnXFnvU5JabPnv8n', # Clyde — berat, sepuh, berwibawa
        'style': 0.50, 'stability': 0.55,
        'lines': {
            'atk':   'Huuuh! Silat sejati!',
            'heavy': 'Gempa Nusantara!',
            'hurt':  'Grrgh! Tenaga yang hebat!',
            'super': 'Murka Petir Gempa Nusantara!',
            'win':   'Silat Nusantara tak akan pernah terkalahkan!',
            'taunt': 'Majulah anak muda!'
        }
    },
    'bima': {
        'voice_id': 'ODq5zmih8GrVes37Dizd', # Patrick — super berat, lantang, perkasa
        'style': 0.65, 'stability': 0.44,
        'lines': {
            'atk':   'Graaah! Otot baja!',
            'heavy': 'Bantingan Besi!',
            'hurt':  'Ugh! Cuma geli-geli!',
            'super': 'Teriakan Titan! Meteor Otot Bima Perkasa!',
            'win':   'Rasakan tenaga otot Nusantara!',
            'taunt': 'Ayo adu kekuatan denganku!'
        }
    },
    'pakbos': {
        'voice_id': 'onwK4e9ZLuTAKqWW03F9', # Daniel — karismatik, tegas, eksekutif
        'style': 0.48, 'stability': 0.58,
        'lines': {
            'atk':   'Setuju! Eksekusi!',
            'heavy': 'Ketok Palu Sakti!',
            'hurt':  'Whoa! Anggaran meleset!',
            'super': 'Hujan Dana! Vonis Emas Sultan Nusantara!',
            'win':   'Keputusan sudah bulat, saya pemenangnya!',
            'taunt': 'Anggaran sudah disetujui, siap-siap!'
        }
    },
    'reza': {
        'voice_id': 'IKne3meq5aSn9XLyUdCD', # Charlie — santai, gaul, usil
        'style': 0.65, 'stability': 0.42,
        'lines': {
            'atk':   'Woi! Kena nih!',
            'heavy': 'Lemparan Sandal Jepit!',
            'hurt':  'Aduh bro! Sabar dong!',
            'super': 'Kombo Warkop Neon! Badai Sandal Seribu!',
            'win':   'Santai dulu bro, jagoan tongkrongan menang!',
            'taunt': 'Santai dulu bro, baru kena sandal!'
        }
    },
    'fajar': {
        'voice_id': 'N2lVS1w4EtoT3dr4eOWO', # Callum — kalem, adem, santuy
        'style': 0.35, 'stability': 0.62,
        'lines': {
            'atk':   'Pelan tapi pasti.',
            'heavy': 'Semburan Es Kopi!',
            'hurt':  'Waduh, kopiku tumpah.',
            'super': 'Tsunami Kopi Senja! Ekstraksi Supernova!',
            'win':   'Ngopi dulu biar santuy. Kemenangan yang tenang.',
            'taunt': 'Ngopi dulu biar santuy.'
        }
    }
}

def tts_elevenlabs(api_key, voice_id, text, stability=0.5, style=0.5):
    url = f'https://api.elevenlabs.io/v1/text-to-speech/{voice_id}?output_format=mp3_44100_96'
    payload = json.dumps({
        'text': text,
        'model_id': 'eleven_multilingual_v2',
        'voice_settings': {
            'stability': stability,
            'similarity_boost': 0.78,
            'style': style,
            'use_speaker_boost': True
        }
    }).encode('utf-8')
    req = urllib.request.Request(url, data=payload, headers={
        'xi-api-key': api_key,
        'Content-Type': 'application/json',
        'Accept': 'audio/mpeg'
    }, method='POST')
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--key', default=os.environ.get('ELEVENLABS_API_KEY') or os.environ.get('XI_API_KEY') or '')
    args = ap.parse_args()
    if not args.key:
        print('ERROR: ELEVENLABS_API_KEY belum diset. Jalankan: python tools/gen_elevenlabs_voices.py --key <API_KEY>')
        sys.exit(1)

    with open(SOUNDBANK_PATH, 'r', encoding='utf-8') as f:
        bank = json.load(f)

    done = 0
    for cid, cfg in LOCAL_VOICES.items():
        for kind, text in cfg['lines'].items():
            key_name = f'{cid}_{kind}.mp3'
            mp3 = tts_elevenlabs(args.key, cfg['voice_id'], text, cfg['stability'], cfg['style'])
            bank[key_name] = base64.b64encode(mp3).decode('ascii')
            done += 1
            print(f'  [ElevenLabs] OK {key_name:18s} ({len(mp3)} B)')

    with open(SOUNDBANK_PATH, 'w', encoding='utf-8') as f:
        json.dump(bank, f, separators=(',', ':'))
    print(f'\nSELESAI! {done}/60 voiceover ElevenLabs dikemas ke {SOUNDBANK_PATH} ({os.path.getsize(SOUNDBANK_PATH)//1024} KB)')

if __name__ == '__main__':
    main()

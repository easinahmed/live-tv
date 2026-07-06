import { Channel, CategoryKey } from './types';
import { M3U_SOURCES } from './constants';

export async function fetchAndParseAllM3U(): Promise<Channel[]> {
  const allChannels: Channel[] = [];
  
  const fetchPromises = M3U_SOURCES.map(async (source) => {
    try {
      const response = await fetch(source.url, {
        next: { revalidate: 3600 } // cache for an hour
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const text = await response.text();
      
      const parsedChannels = parseM3U(text, source.category);
      
      // For thread safety / async push, we can just return it and flatMap later
      return parsedChannels;
    } catch (error) {
      console.error(`Failed to fetch or parse ${source.url}`, error);
      return [];
    }
  });

  const results = await Promise.all(fetchPromises);
  results.forEach(channels => allChannels.push(...channels));
  
  // Deduplicate by URL to avoid showing the same stream multiple times
  const uniqueChannels = Array.from(new Map(allChannels.map(item => [item.url, item])).values());
  
  return uniqueChannels.filter(c => c.url && c.name);
}

function parseM3U(m3uContent: string, defaultCategory: CategoryKey): Channel[] {
  const channels: Channel[] = [];
  const lines = m3uContent.split('\n');
  
  let currentChannel: Partial<Channel> = {};
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    if (line.startsWith('#EXTINF:')) {
      const idMatch = line.match(/tvg-id="([^"]*)"/);
      const logoMatch = line.match(/tvg-logo="([^"]*)"/);
      const groupMatch = line.match(/group-title="([^"]*)"/);
      
      const commaIndex = line.lastIndexOf(',');
      const name = commaIndex !== -1 ? line.substring(commaIndex + 1).trim() : 'Unknown Channel';
      
      currentChannel = {
        id: idMatch && idMatch[1] ? idMatch[1] : Math.random().toString(36).substring(7),
        name: name,
        logo: logoMatch ? logoMatch[1] : '',
        group: groupMatch ? groupMatch[1] : 'Uncategorized',
        category: defaultCategory,
      };
      
      if (idMatch && idMatch[1]) {
        const idStr = idMatch[1].split('@')[0];
        const parts = idStr.split('.');
        if (parts.length > 1) {
          const possibleCountry = parts[parts.length - 1].toUpperCase();
          if (possibleCountry.length === 2) {
            currentChannel.country = possibleCountry;
          }
        }
      }
    } else if (line.startsWith('http')) {
      if (currentChannel.name) {
        currentChannel.url = line;
        channels.push(currentChannel as Channel);
        currentChannel = {};
      }
    }
  }
  
  return channels;
}

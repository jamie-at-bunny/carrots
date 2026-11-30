// Use this file for screenshots so every port is compared on the same code.
use std::collections::HashMap;
use std::time::{Duration, Instant};

const RETRIES: u8 = 3;

#[derive(Debug, Clone, PartialEq)]
pub enum Region {
    Europe,
    NorthAmerica,
}

/// The outcome of purging a pull zone.
#[derive(Debug)]
pub struct PurgeResult<'a> {
    pub zone: &'a str,
    pub elapsed: Duration,
}

pub trait Purge {
    fn purge(&mut self, zone: &str) -> Result<PurgeResult<'_>, String>;
}

pub struct Cache {
    zones: HashMap<String, Region>,
}

impl Purge for Cache {
    fn purge(&mut self, zone: &str) -> Result<PurgeResult<'_>, String> {
        let started = Instant::now();
        for attempt in 0..RETRIES {
            if let Some((name, _region)) = self.zones.get_key_value(zone) {
                println!("purged {name} on attempt {}", attempt + 1);
                return Ok(PurgeResult { zone: name, elapsed: started.elapsed() });
            }
        }
        Err(format!("zone {zone:?} not found"))
    }
}
